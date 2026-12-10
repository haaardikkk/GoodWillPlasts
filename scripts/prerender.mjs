// Runs after the client and server builds. Writes one static HTML file per route, with its
// own title, description, canonical, social tags, structured data and full page content,
// then 404.html and sitemap.xml. React takes over the same HTML in the browser.

import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const SERVER = path.join(ROOT, "dist-ssr");

const { ROUTES, SITE_URL, jsonLdString, notFound, render } = await import(pathToFileURL(path.join(SERVER, "entry-server.js")).href);
const template = await fs.readFile(path.join(DIST, "index.html"), "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => (/^https?:/.test(p) ? p : `${SITE_URL}${p}`);

/** Replaces exactly one match, and fails the build if index.html no longer has it. */
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: index.html has no match for ${pattern}`);
  return html.replace(pattern, () => value);
}
const setMeta = (html, attr, key, value) =>
  swap(html, new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`), `<meta ${attr}="${key}" content="${esc(value)}" />`);

function page(meta, url) {
  let html = template;
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = swap(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, meta.robots ? "" : `<link rel="canonical" href="${esc(abs(meta.path))}" />`);
  html = setMeta(html, "name", "description", meta.description);
  if (meta.robots) html = setMeta(html, "name", "robots", meta.robots);
  html = setMeta(html, "property", "og:url", abs(meta.robots ? "/" : meta.path));
  html = setMeta(html, "property", "og:title", meta.title);
  html = setMeta(html, "property", "og:description", meta.description);
  html = setMeta(html, "name", "twitter:title", meta.title);
  html = setMeta(html, "name", "twitter:description", meta.description);
  if (meta.image) {
    html = setMeta(html, "property", "og:image", abs(meta.image));
    html = setMeta(html, "property", "og:image:alt", meta.imageAlt);
    html = setMeta(html, "name", "twitter:image", abs(meta.image));
  }
  const json = jsonLdString(meta);
  if (json) html = swap(html, /<\/head>/, `  <script type="application/ld+json" id="route-jsonld">${json}</script>\n  </head>`);
  return swap(html, /<div id="root"><\/div>/, `<div id="root">${render(url)}</div>`);
}

async function write(file, content) {
  const target = path.join(DIST, file);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, content);
}

for (const meta of ROUTES) {
  if (meta.image) await fs.access(path.join(DIST, meta.image)); // fail if a social image is missing
  await write(meta.path === "/" ? "index.html" : `${meta.path.slice(1)}/index.html`, page(meta, meta.path));
}
await write("404.html", page(notFound, "/404"));

await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${ROUTES.map((r) => `  <url>
    <loc>${esc(abs(r.path))}</loc>${(r.images ?? []).map((src) => `
    <image:image><image:loc>${esc(abs(src))}</image:loc></image:image>`).join("")}
  </url>`).join("\n")}
</urlset>
`,
);

await fs.rm(SERVER, { recursive: true, force: true });
console.log(`prerender: ${ROUTES.length} pages, 404.html and sitemap.xml`);
