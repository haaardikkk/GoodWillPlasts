import { Link } from "react-router-dom";
import { useState } from "react";
import CatalogueLink from "@/components/site/CatalogueLink";
import ContactSection from "@/components/site/ContactSection";
import HeroStage from "@/components/site/HeroStage";
import Machine from "@/components/site/Machine";
import ProductCard from "@/components/site/ProductCard";
import QuoteBuilder from "@/components/site/QuoteBuilder";
import factory from "@/assets/factory.webp";
import { GROUPS, altText, inGroup, photo, product, productPath, type GroupSlug } from "@/data/products";
import type { CSSProperties } from "react";

const PACKED = ["Chemicals", "Edible oil", "Lubricants", "Food ingredients", "Pharma powders", "Cleaners", "Agro inputs", "Cosmetics"];

function Marquee() {
  const run = PACKED.flatMap((name) => [
    <span key={name}>{name}</span>,
    <svg key={`${name}-i`} width="18" height="22" viewBox="0 0 18 22"><path d="M2 2h14l2 5v9l-2 5H2l-2-5V7z" fill="#0B2545" /></svg>,
  ]);
  return (
    <div className="marquee" role="img" aria-label={`Packing for ${PACKED.join(", ")}`}>
      <div className="mq" aria-hidden="true"><div className="mq" style={{ animation: "none" }}>{run}</div><div className="mq" style={{ animation: "none" }}>{run}</div></div>
    </div>
  );
}

function Range() {
  const [tab, setTab] = useState<GroupSlug | "all">("all");
  const tabs: { id: GroupSlug | "all"; label: string }[] = [{ id: "all", label: "All" }, ...GROUPS.map((g) => ({ id: g.slug, label: g.tab }))];
  return (
    <section id="range">
      <span id="product-categories" />
      <div className="wrap pad">
        <div className="between rv">
          <h2 className="h2">Pick a shape.<br />Pick a colour.</h2>
          <div className="tabs" role="group" aria-label="Filter products">
            {tabs.map((t) => <button key={t.id} type="button" className={t.id === tab ? "tab on" : "tab"} aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>{t.label}</button>)}
          </div>
        </div>
        <div className="grid" style={{ marginTop: 56 }}>
          {GROUPS.filter((g) => tab === "all" || tab === g.slug).flatMap((g) => inGroup(g.slug)).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="row" style={{ marginTop: 56 }}><CatalogueLink className="bt navy" /></div>
      </div>
    </section>
  );
}

const FITS: { name: string; picks: [id: string, why: string][] }[] = [
  { name: "Chemicals", picks: [["rocket", "Tamper-evident cap, 4 mm wall"], ["double", "Extra strength for outdoor storage"], ["mauser", "Fits standard dispensing fittings"]] },
  { name: "Edible oil", picks: [["narrow", "Food grade, 38 mm mouth"], ["mauser", "For bigger packs, food grade on request"]] },
  { name: "Powders", picks: [["open", "280 mm mouth fills quickly"], ["taper", "Tapered, so nothing is left behind"]] },
  { name: "Food ingredients", picks: [["open", "Gasket-sealed lid"], ["taper", "Smooth, easy-clean walls"], ["glossy", "Non-porous gloss finish"]] },
  { name: "Lubricants", picks: [["rocket", "Secure seal for bulk oils"], ["mauser", "Narrow neck, clean pour"]] },
  { name: "Cleaners", picks: [["sauce", "Child-resistant cap option"], ["jerry", "Spout and handle for bigger packs"]] },
];

function Packing() {
  const [i, setI] = useState(0);
  return (
    <section id="packing" style={{ background: "#E9EFF6" }}>
      <div className="wrap pad two">
        <div className="rv">
          <h2 className="h2">What are you packing?</h2>
          <p className="muted" style={{ margin: "20px 0 32px", maxWidth: "42ch", fontSize: 19 }}>Choose what goes inside. We will show you the container made for it.</p>
          <div className="row" role="group" aria-label="Material" style={{ gap: 10 }}>
            {FITS.map((f, n) => <button key={f.name} type="button" className={n === i ? "chip on" : "chip"} aria-pressed={n === i} onClick={() => setI(n)}>{f.name}</button>)}
          </div>
        </div>
        <div className="fit">
          {FITS[i].picks.map(([id, why]) => {
            const p = product(id);
            return (
              <Link key={`${i}-${id}`} className="fr" to={productPath(p)}>
                <span className="frimg"><img src={photo(p)} alt={altText(p)} loading="lazy" /></span>
                <span style={{ flex: 1, minWidth: 0 }}><span style={{ display: "block", fontSize: 22, lineHeight: 1.2, fontWeight: 800 }}>{p.name}</span><span className="muted">{why}</span></span>
                <span style={{ fontSize: 26, fontWeight: 800, whiteSpace: "nowrap" }}>{p.size}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const STATS: [number, string, string][] = [[10, "+", "years of moulding"], [100, "+", "business customers"], [11, "", "container types"], [50, " L", "largest drum"]];

function Factory() {
  return (
    <section id="factory" style={{ background: "#1450D2", color: "#FFF" }}>
      <div className="wrap pad">
        <div className="two" style={{ alignItems: "end" }}>
          <h2 className="h2 rv">Made in Barhi for ten years</h2>
          <p className="rv" style={{ maxWidth: "46ch", fontSize: 20 }}>Our own engineers and quality team run the plant in the Barhi Industrial Area and check production around the clock.</p>
        </div>
        <div style={{ margin: "56px 0", height: "clamp(260px, 36vw, 500px)", borderRadius: 24, overflow: "hidden" }}>
          <img className="zoom" src={factory} alt="Blue HDPE drums on a warehouse floor" width={1280} height={720} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: 32 }}>
          {STATS.map(([n, suffix, label]) => (
            <div className="stat" key={label}><b><span className="cnt" role="img" aria-label={String(n)} style={{ "--n": n } as CSSProperties} />{suffix}</b><span className="l">{label}</span></div>
          ))}
        </div>
        <ul style={{ margin: "56px 0 0", padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: 10, fontSize: 18, fontWeight: 700 }}>
          {["ISO 9001:2015 certified", "UN certified packaging", "Food-grade material", "Custom designs"].map((t) => <li key={t} style={{ padding: "14px 20px", borderRadius: 12, background: "#0B2545" }}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return <><HeroStage /><Marquee /><Range /><Machine /><Packing /><Factory /><QuoteBuilder /><ContactSection /></>;
}
