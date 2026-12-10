import { useEffect, useRef, type ReactNode } from "react";
import { Link, useLocation, useNavigationType } from "react-router-dom";
import markDark from "@/assets/mark-dark.webp";
import markLight from "@/assets/mark-light.webp";
import { GROUPS, groupPath, inGroup, productPath } from "@/data/products";
import { EMAIL, EXT, INDIAMART_URL, MAPS_URL, PHONE, PHONE2, WHATSAPP_URL } from "@/lib/site";
import { applySEO } from "@/lib/seo";
import { metaFor } from "@/lib/page-meta";
import CatalogueLink from "./CatalogueLink";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

const NAV = [
  { to: "/products", label: "Products" },
  { to: "/#made", label: "How we make them" },
  { to: "/resources", label: "Guides" },
  { to: "/contact", label: "Contact" },
];

/** Updates the page's SEO tags and scroll position on every client-side navigation. */
function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const first = useRef(true);
  useEffect(() => applySEO(metaFor(pathname)), [pathname]);
  useEffect(() => {
    const isFirst = first.current;
    first.current = false;
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } else if (!isFirst && type !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname, hash, key, type]);
  return null;
}

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  return (
    <div className="site">
      <RouteEffects />
      <a className="skip" href="#main">Skip to content</a>
      <header className="hd">
        <div>
          <Link className="logo" to="/"><img src={markDark} alt="" width={52} height={42} />GoodWill Plast</Link>
          <nav className="nav" aria-label="Main">{NAV.map((n) => <Link key={n.to} className="nl" to={n.to}>{n.label}</Link>)}</nav>
          <details className="mm" key={pathname + hash}>
            <summary>Menu</summary>
            <nav aria-label="Main">{NAV.map((n) => <Link key={n.to} className="nl" to={n.to}>{n.label}</Link>)}<CatalogueLink className="nl dlm" /></nav>
          </details>
          <div className="hda">
            <CatalogueLink className="bt yellow"><span className="cl">Catalogue</span></CatalogueLink>
            <a className="bt navy" href={PHONE.tel} aria-label={`Call ${PHONE.text}`}><PhoneIcon /><span className="hm">{PHONE.short}</span></a>
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="ft">
        <div className="wrap ftg">
          <div>
            <img src={markLight} alt="GoodWill Plast" width={92} height={74} style={{ objectFit: "contain" }} loading="lazy" />
            <address style={{ marginTop: 14, fontStyle: "normal" }}>647, Phase-2, Barhi Industrial Area,<br />Sonepat, Haryana 131101</address>
            <p style={{ marginTop: 8 }}>Monday to Saturday, 9 am to 6 pm</p>
          </div>
          {GROUPS.map((g) => (
            <nav key={g.slug} aria-label={g.title}>
              <h2><Link to={groupPath(g.slug)}>{g.title}</Link></h2>
              <ul>{inGroup(g.slug).map((p) => <li key={p.id}><Link to={productPath(p)}>{p.name}</Link></li>)}</ul>
            </nav>
          ))}
          <nav aria-label="Company">
            <h2><Link to="/contact">Company</Link></h2>
            <ul>
              {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
              <li><CatalogueLink /></li>
              <li><a href={PHONE.tel}>{PHONE.text}</a></li>
              <li><a href={PHONE2.tel}>{PHONE2.text}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={MAPS_URL} {...EXT}>Directions</a></li>
              <li><a href={INDIAMART_URL} {...EXT}>IndiaMART</a></li>
            </ul>
          </nav>
        </div>
        <div className="ftw" aria-hidden="true">GoodWill Plast</div>
      </footer>
      <div className="dock">
        <div className="dockin">
          <a href={PHONE.tel} aria-label="Call" title="Call" style={{ background: "#1450D2", color: "#FFF" }}><PhoneIcon /></a>
          <a href={WHATSAPP_URL} {...EXT} aria-label="WhatsApp" title="WhatsApp" style={{ background: "#137A3A", color: "#FFF" }}><WhatsAppIcon /></a>
          <a href={MAPS_URL} {...EXT} aria-label="Directions in Google Maps" title="Directions" style={{ background: "#FFC629", color: "#0B2545" }}><PinIcon /></a>
        </div>
      </div>
    </div>
  );
}
