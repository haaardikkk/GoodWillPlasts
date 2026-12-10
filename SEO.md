# SEO & search console setup

## How it works

- Every public page has its own title, description, canonical URL, Open Graph/Twitter tags and JSON-LD.
  The values live in `src/lib/page-meta.ts` and are used both by the React pages and by
  `scripts/prerender.mjs`, which runs after `vite build` (`npm run build`).
- `npm run build` builds the site, then renders every page to its own HTML file
  (`dist/products/rocket-drum/index.html`, ...) with the full text, links and images, plus `404.html` and
  `sitemap.xml` (with product images). Crawlers and AI assistants that don't run JavaScript see everything.
- To add or change a product, edit `src/data/products.ts`. Its page, title, schema and sitemap entry follow.
  A new product also needs a 1200x630 share image at `public/og/<slug>.jpg`; the build stops without it.
- Site-wide structured data (Organization + LocalBusiness, WebSite) is in `index.html`. Pages add
  BreadcrumbList, CollectionPage/ItemList, FAQPage, ContactPage and Product nodes.
- Product nodes intentionally have no price, offer or rating, because prices are quoted per order and
  there are no published reviews. They're valid schema.org, but Google won't show product rich
  results (price/stars) for them unless real offer data is added.
- URLs have no trailing slash (`trailingSlash: false` in `vercel.json`). Unknown URLs return a real 404 status
  with the branded 404 page.

## Production domain

`https://www.goodwillplast.in`. To change it, update `SITE_URL` in `src/lib/site.ts`, the URLs in `index.html`
and the sitemap line in `public/robots.txt`. Point any other domains at the primary one with a 301 redirect in
Vercel → Domains.

## Google Search Console

1. Go to https://search.google.com/search-console and add a property.
   - **Domain property** (recommended): add the TXT record Google shows you at your DNS provider.
   - **URL-prefix property**: the repo already contains a verification file
     (`public/googledc58b42f17bfa215.html`) and a `google-site-verification` meta tag in `index.html`.
     These were already in the project; they only verify if they belong to the Google account you use.
2. Sitemaps → submit `sitemap.xml`.
3. Pages (Indexing) report: check which URLs are indexed and why others are excluded.
4. URL Inspection: test a product URL, then "Request indexing" for important pages.
5. Performance: review queries, clicks, impressions and CTR per page.
6. Enhancements → Breadcrumbs / Product snippets: review structured data warnings. You can also test
   any URL at https://search.google.com/test/rich-results and https://validator.schema.org.

## Bing Webmaster Tools

1. Go to https://www.bing.com/webmasters and sign in.
2. Easiest: "Import from Google Search Console" once the GSC property is verified. Otherwise verify with
   the XML file, meta tag or DNS CNAME that Bing gives you (add a meta tag to `index.html` or a file to
   `public/`).
3. Sitemaps → submit `https://<your-domain>/sitemap.xml`.
4. Use URL Inspection and Site Explorer for crawl/index issues, and Search Performance for queries.
5. Optional: enable IndexNow in Bing to get changed pages picked up faster.

Nothing has been submitted to either tool yet. That has to be done from the company's own accounts.
