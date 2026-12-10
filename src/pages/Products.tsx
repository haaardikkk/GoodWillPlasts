import { Link } from "react-router-dom";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import CatalogueLink from "@/components/site/CatalogueLink";
import ProductCard from "@/components/site/ProductCard";
import QuoteBuilder from "@/components/site/QuoteBuilder";
import { GROUPS, PRODUCTS, group as getGroup, groupPath, inGroup, type GroupSlug } from "@/data/products";
import { FAQ, groupCrumbs } from "@/lib/page-meta";

export default function Products({ group }: { group?: GroupSlug }) {
  const g = group && getGroup(group);
  const products = group ? inGroup(group) : PRODUCTS;
  const tabs = [{ to: "/products", label: "All" }, ...GROUPS.map((x) => ({ to: groupPath(x.slug), label: x.tab }))];
  const current = group ? groupPath(group) : "/products";
  return (
    <>
      <section className="lift">
        <div className="wrap pad" style={{ paddingTop: 132 }}>
          <Breadcrumbs items={group ? groupCrumbs(group) : [{ name: "Home", path: "/" }, { name: "Products", path: "/products" }]} />
          <div className="between" style={{ marginTop: 20 }}>
            <div>
              <h1 className="h1">{g ? g.title : "Drums, cans and PET jars"}</h1>
              <p className="muted" style={{ marginTop: 20, maxWidth: "58ch", fontSize: 20 }}>
                {g ? g.intro : "Eleven containers from 250 ml to 50 litres, moulded in Sonepat, Haryana. Pick one to see its sizes, colours and specifications."}
              </p>
            </div>
            <nav className="tabs" aria-label="Product groups">
              {tabs.map((t) => <Link key={t.to} to={t.to} className={t.to === current ? "tab on" : "tab"} aria-current={t.to === current ? "page" : undefined}>{t.label}</Link>)}
            </nav>
          </div>
          <div className="grid" style={{ marginTop: 56 }}>{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          <div className="row" style={{ marginTop: 56 }}><CatalogueLink className="bt navy" /></div>
        </div>
      </section>
      <QuoteBuilder />
      {!group && (
        <section id="faq">
          <div className="wrap pad two">
            <h2 className="h2 rv">Questions buyers ask</h2>
            <div>{FAQ.map((f) => <details className="faq" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>
      )}
    </>
  );
}
