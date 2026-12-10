import { GROUPS, PRODUCTS, altText, group, groupPath, inGroup, photos, productPath, type GroupSlug, type Product } from "@/data/products";
import { SITE_URL, absolute } from "@/lib/site";

// Titles, descriptions and structured data for every public route. Used by the React
// pages and by the build-time prerender, so both always agree.

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  robots?: string;
  jsonLd?: object[];
  /** Image URLs to list in the sitemap. */
  images?: string[];
};

const ORG = { "@id": `${SITE_URL}/#organization` };
const WEBSITE = { "@id": `${SITE_URL}/#website` };

export type Crumb = { name: string; path: string };
export const groupCrumbs = (g: GroupSlug): Crumb[] => [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: group(g).title, path: groupPath(g) },
];
export const productCrumbs = (p: Product): Crumb[] => [...groupCrumbs(p.group), { name: p.name, path: productPath(p) }];

const breadcrumbs = (items: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absolute(c.path) })),
});
const itemList = (products: Product[]) => ({
  "@type": "ItemList",
  itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absolute(productPath(p)), name: `${p.name}, ${p.size}` })),
});
const collection = (name: string, path: string, products: Product[]) => ({
  "@type": "CollectionPage", name, url: absolute(path), isPartOf: WEBSITE, mainEntity: itemList(products),
});

const list = (words: string[]) => (words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`);

/** A plain-language paragraph built from the product's own data. */
export const productSummary = (p: Product) => {
  const spec = Object.fromEntries(p.specs) as Record<string, string>;
  const uses = list(p.uses.map((u) => (/^(Pharma|[A-Z]{2})/.test(u) ? u : u.charAt(0).toLowerCase() + u.slice(1))));
  if (!p.colours.length) return `GoodWill Plast makes clear PET jars from 250 ml to 5 L in virgin PET, along with preforms for companies that blow their own jars. They are used for ${uses}.`;
  return `The GoodWill Plast ${p.name} holds ${p.size}${spec.Material ? ` and is made from ${spec.Material.replace(/^(Virgin|Premium|Food-grade|Chemical-grade|UV-stabilised)/, (m) => (m.startsWith("UV") ? m : m.toLowerCase()))}` : ""}. It is used for ${uses}. Colours: ${list(p.colours)}. Made in Sonepat, Haryana and supplied in bulk across India.`;
};

const NOUN: Record<GroupSlug, string> = { drums: "HDPE Drum", cans: "HDPE Can", "jars-and-preforms": "" };

const home: PageMeta = {
  path: "/",
  title: "HDPE Drums, Jerry Cans & PET Jars Manufacturer in India | GoodWill Plast",
  description: "GoodWill Plast manufactures HDPE drums, jerry cans, edible oil cans and PET jars in Sonepat, Haryana. 5L to 50L, multiple colours, bulk B2B supply across India.",
  jsonLd: [{ ...itemList(PRODUCTS), name: "GoodWill Plast products" }],
};

export const FAQ: { q: string; a: string }[] = [
  { q: "What sizes of drums and cans do you make?", a: "Drums come in 35 L and 50 L. Cans come in 5 L, 20 L and 35 L. PET jars run from 250 ml to 5 L." },
  { q: "Which container should I use for edible oil?", a: "The 5 L Narrow Mouth Can is food grade and made for edible oil. For bigger packs, ask us about the 35 L Mauser Jerry Can in food-grade material." },
  { q: "Which drum is best for powders and granules?", a: "The Open Mouth Drum has a 280 mm mouth, so it fills quickly. The Taper Drum has sloping walls, so powder slides out and nothing is left behind. Both hold 50 L." },
  { q: "Which containers are suitable for chemicals?", a: "The Rocket Drum, Double Layered Drum, Mauser Jerry Can and Deluxe Can are made for industrial chemicals. Tell us which chemical you pack and we will help you choose." },
  { q: "What colours can I order?", a: "Most containers come in four or five colours, from blue, green, yellow, orange, red and white. Each product page shows the colours for that container." },
  { q: "How do I get a price?", a: "Use the quote builder on our home page, send us a WhatsApp message, or call +91 98113 47037. Tell us the container, the colour and how many you need." },
  { q: "Where is your factory?", a: "At 647, Phase-2, Barhi Industrial Area, Sonepat, Haryana 131101. We are open Monday to Saturday, 9 am to 6 pm." },
];

const products: PageMeta = {
  path: "/products",
  title: "HDPE Drums, Cans & PET Jars: Full Range | GoodWill Plast",
  description: "See all 11 GoodWill Plast containers: HDPE drums, jerry cans, edible oil cans, sauce cans and PET jars, with sizes, colours and specifications.",
  jsonLd: [
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }]),
    collection("GoodWill Plast products", "/products", PRODUCTS),
    { "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

const groupMeta = (slug: GroupSlug): PageMeta => {
  const g = group(slug);
  return {
    path: groupPath(slug), title: g.seoTitle, description: g.description,
    jsonLd: [breadcrumbs(groupCrumbs(slug)), collection(g.title, groupPath(slug), inGroup(slug))],
  };
};

const productMeta = (p: Product): PageMeta => {
  const path = productPath(p);
  const material = p.specs.find(([k]) => k === "Material")?.[1];
  const pet = !p.colours.length;
  return {
    path,
    title: pet ? "PET Jars & Preforms, 250 ml to 5 L | GoodWill Plast" : `${p.name} ${p.size}: ${NOUN[p.group]} Manufacturer | GoodWill Plast`,
    description: `${p.blurb} ${pet ? "" : `${p.size}, ${p.colours.length} colours. `}Made in Sonepat, Haryana and supplied in bulk across India.`,
    image: `/og/${p.slug}.jpg`,
    imageAlt: altText(p),
    images: photos(p),
    jsonLd: [
      breadcrumbs(productCrumbs(p)),
      // No offers or ratings: prices are quoted per order and no reviews are published.
      {
        "@type": "Product",
        "@id": `${absolute(path)}#product`,
        name: pet ? p.name : `${p.name} ${p.size}`,
        description: productSummary(p),
        url: absolute(path),
        image: photos(p).map(absolute),
        category: group(p.group).title,
        brand: { "@type": "Brand", name: "GoodWill Plast" },
        manufacturer: ORG,
        ...(material ? { material } : {}),
        ...(pet ? {} : { color: p.colours.join(", ") }),
        additionalProperty: p.specs.map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
      },
    ],
  };
};

const resources: PageMeta = {
  path: "/resources",
  title: "HDPE Drum & Container Buying Guides | GoodWill Plast",
  description: "Guides on choosing plastic drums, HDPE containers and industrial packaging for B2B buyers in India, from GoodWill Plast, Sonepat.",
  jsonLd: [breadcrumbs([{ name: "Home", path: "/" }, { name: "Buying guides", path: "/resources" }])],
};

const contact: PageMeta = {
  path: "/contact",
  title: "Contact GoodWill Plast | Plastic Drum Factory in Sonepat, Haryana",
  description: "Call +91 98113 47037, send a WhatsApp message or visit our factory at 647, Phase-2, Barhi Industrial Area, Sonepat, Haryana. Monday to Saturday, 9 am to 6 pm.",
  jsonLd: [
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
    { "@type": "ContactPage", name: "Contact GoodWill Plast", url: absolute("/contact"), about: ORG, isPartOf: WEBSITE },
  ],
};

export const notFound: PageMeta = {
  path: "/404",
  title: "Page not found | GoodWill Plast",
  description: "This page doesn't exist. Browse GoodWill Plast HDPE drums, cans and PET jars.",
  robots: "noindex, follow",
};

/** Every page that search engines should index. */
export const ROUTES: PageMeta[] = [home, products, ...GROUPS.map((g) => groupMeta(g.slug)), ...PRODUCTS.map(productMeta), resources, contact];

const byPath = new Map(ROUTES.map((r) => [r.path, r]));
export const metaFor = (pathname: string): PageMeta => byPath.get(pathname.replace(/\/+$/, "") || "/") ?? notFound;

export const jsonLdString = (meta: PageMeta) =>
  meta.jsonLd?.length ? JSON.stringify({ "@context": "https://schema.org", "@graph": meta.jsonLd }).replace(/</g, "\\u003c") : "";

