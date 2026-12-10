import { absolute } from "@/lib/site";
import { jsonLdString, type PageMeta } from "@/lib/page-meta";

const DEFAULT_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1";
const DEFAULT_IMAGE = "/og-image.jpg";

/** Updates the document head on client-side navigation. First load is handled by the prerendered HTML. */
export function applySEO(meta: PageMeta) {
  document.title = meta.title;

  const setMeta = (key: "name" | "property", id: string, content: string) => {
    let el = document.head.querySelector(`meta[${key}="${id}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(key, id);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };
  const url = absolute(meta.path);
  const image = absolute(meta.image ?? DEFAULT_IMAGE);
  setMeta("name", "description", meta.description);
  setMeta("name", "robots", meta.robots ?? DEFAULT_ROBOTS);
  setMeta("property", "og:title", meta.title);
  setMeta("property", "og:description", meta.description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", image);
  setMeta("property", "og:image:alt", meta.imageAlt ?? "GoodWill Plast HDPE drums and cans");
  setMeta("name", "twitter:title", meta.title);
  setMeta("name", "twitter:description", meta.description);
  setMeta("name", "twitter:image", image);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (meta.robots?.startsWith("noindex")) {
    canonical?.remove();
  } else {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }

  document.getElementById("route-jsonld")?.remove();
  const json = jsonLdString(meta);
  if (json) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "route-jsonld";
    script.textContent = json;
    document.head.appendChild(script);
  }
}
