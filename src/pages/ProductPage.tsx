import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ContactSection from "@/components/site/ContactSection";
import ProductCard, { Swatches } from "@/components/site/ProductCard";
import { ArrowIcon, PhoneIcon } from "@/components/site/icons";
import { DEEP, PRODUCTS, TINT, altText, cap, group, groupPath, inGroup, photo, productPath, type Colour, type Product } from "@/data/products";
import { productCrumbs, productSummary } from "@/lib/page-meta";
import { PHONE } from "@/lib/site";

export default function ProductPage({ product: p }: { product: Product }) {
  const { state } = useLocation();
  const [colour, setColour] = useState<Colour>(p.defaultColour);
  const pet = !p.colours.length;

  // Keep the colour chosen on the card that led here.
  useEffect(() => {
    const picked = (state as { colour?: Colour } | null)?.colour;
    if (picked && p.colours.includes(picked)) setColour(picked);
  }, [state, p]);

  const i = PRODUCTS.indexOf(p);
  const at = (d: number) => productPath(PRODUCTS[(i + d + PRODUCTS.length) % PRODUCTS.length]);
  const others = inGroup(p.group).filter((x) => x !== p).slice(0, 4);
  const more = others.length ? others : inGroup("cans").slice(0, 4);

  return (
    <>
      <section className="lift">
        <div className="pv">
          <div className="pstage" style={{ background: pet ? "#E3EAF1" : TINT[colour] }}>
            {pet ? <img className="cover" src={photo(p)} alt={altText(p)} width={900} height={433} /> : (
              <>
                <span aria-hidden="true" className="wm big" style={{ color: DEEP[colour] }}>{p.litres}<i className="lt">L</i></span>
                <img key={colour} className="pi" src={photo(p, colour)} alt={altText(p, colour)} {...({ fetchpriority: "high" } as Record<string, string>)} />
              </>
            )}
            <div className="pnav">
              <Link className="bt white" to={at(-1)} aria-label="Previous product">Previous</Link>
              <Link className="bt white" to={at(1)} aria-label="Next product">Next <ArrowIcon /></Link>
            </div>
          </div>
          <div className="pinfo">
            <Breadcrumbs items={productCrumbs(p)} />
            <h1 className="h1" style={{ fontSize: "clamp(44px, 5vw, 76px)" }}>{p.name}</h1>
            <p style={{ maxWidth: "40ch", fontSize: 21 }}>{p.blurb}</p>
            <dl className="specs">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            {!pet && <div><div style={{ fontWeight: 700 }}>Colour: {cap(colour)}</div><Swatches product={p} value={colour} onPick={setColour} /></div>}
            <div className="row">
              <Link className="bt blue" to="/#quote" state={{ quote: { id: p.id, colour } }}>Quote this <ArrowIcon /></Link>
              <a className="bt line" href={PHONE.tel}><PhoneIcon />Call {PHONE.text}</a>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap pad">
          <p style={{ maxWidth: "68ch", marginBottom: 56, fontSize: 21 }}>{productSummary(p)}</p>
          <div className="two">
            <div><h2 className="h3">Used for</h2><ul className="list">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul></div>
            <div><h2 className="h3">Why buyers pick it</h2><ul className="list">{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul></div>
          </div>
        </div>
      </section>
      <section style={{ background: "#E9EFF6" }}>
        <div className="wrap pad">
          <div className="between rv">
            <h2 className="h2">More {others.length ? group(p.group).title : "containers"}</h2>
            <Link className="bt navy" to={others.length ? groupPath(p.group) : "/products"}>See all</Link>
          </div>
          <div className="grid" style={{ marginTop: 48 }}>{more.map((x) => <ProductCard key={x.id} product={x} />)}</div>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
