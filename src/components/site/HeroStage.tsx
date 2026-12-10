import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { altText, photo, product, productPath, type Colour } from "@/data/products";
import { parallax, prefersCalm } from "./hooks";
import CatalogueLink from "./CatalogueLink";
import { ArrowIcon } from "./icons";

const SLIDES = ([
  ["open", "yellow", "#1450D2", "#FFFFFF", 100],
  ["taper", "orange", "#0B2545", "#FFFFFF", 104],
  ["glossy", "green", "#FFC629", "#0B2545", 88],
  ["rocket", "blue", "#FF9D4D", "#0B2545", 98],
  ["deluxe", "red", "#BFD6FF", "#0B2545", 84],
  ["narrow", "yellow", "#0B5B43", "#FFFFFF", 62],
  ["sauce", "orange", "#FFDCD6", "#0B2545", 64],
] as [string, Colour, string, string, number][]).map(([id, colour, bg, fg, thumb]) => ({ p: product(id), colour, bg, fg, thumb, src: photo(product(id), colour) }));

const LINES = ["Drums", "and cans,", "5 to 50", "litres."];
// React 18 only passes this attribute through in lower case.
const HIGH = { fetchpriority: "high" } as Record<string, string>;

export default function HeroStage() {
  const [{ i, was }, setPos] = useState({ i: 0, was: -1 });
  const [play, setPlay] = useState(true);
  const [ready, setReady] = useState(false); // the other slides load after the first paint

  useEffect(() => {
    setReady(true);
    if (prefersCalm()) setPlay(false);
  }, []);
  useEffect(() => {
    if (!play) return;
    const t = setInterval(() => {
      if (!document.hidden) setPos((s) => ({ i: (s.i + 1) % SLIDES.length, was: s.i }));
    }, 4200);
    return () => clearInterval(t);
  }, [play]);

  const go = (n: number) => {
    setPlay(false);
    setPos((s) => (n === s.i ? s : { i: n, was: s.i }));
  };
  const state = (n: number) => (n === i ? " on" : n === was ? " was" : "");
  const { p, fg } = SLIDES[i];

  return (
    <section className="hero" onPointerMove={parallax} style={{ color: fg }}>
      {SLIDES.map((s, n) => <div key={n} className={`fl${state(n)}`} style={{ background: s.bg }} />)}
      <div className="hg wrap">
        <div className="col" style={{ justifyContent: "center", gap: 28, paddingBottom: 24 }}>
          <h1 className="h1">
            {LINES.map((line, n) => <span className="ln" key={line}><span style={{ animationDelay: `${n * 0.09}s` }}>{`${line} `}</span></span>)}
          </h1>
          <p style={{ maxWidth: "40ch", fontSize: 20 }}>We mould HDPE drums, jerry cans and PET jars in Sonepat, Haryana and supply them in bulk to manufacturers across India.</p>
          <div className="row">
            <Link className="bt white" to="/#quote">Build a quote <ArrowIcon /></Link>
            <CatalogueLink className="bt line" />
          </div>
        </div>
        <div className="stage">
          <div aria-hidden="true" className={`num ${i % 2 ? "a" : "b"} d${p.litres.length}`}>{p.litres}<i className="lt">L</i></div>
          <div aria-hidden="true" className="sh" />
          <div className="par">
            {SLIDES.map((s, n) => (n === 0 || ready) && (
              <img key={n} className={`hp${state(n)}`} src={s.src} alt={altText(s.p, s.colour)} aria-hidden={n !== i || undefined} {...(n === 0 ? HIGH : {})} />
            ))}
          </div>
        </div>
      </div>
      <div className="wrap" style={{ position: "relative", zIndex: 3, paddingTop: 16, paddingBottom: 28 }}>
        <div className="between" style={{ alignItems: "center", gap: 12 }}>
          <Link to={productPath(p)} style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 44, color: "inherit", textDecoration: "none", fontSize: 20, fontWeight: 800 }}>{`${p.name}, ${p.size}`} <ArrowIcon /></Link>
          <button type="button" onClick={() => setPlay(!play)} style={{ minHeight: 44, padding: "0 16px", border: "2px solid currentColor", borderRadius: 10, background: "transparent", color: "inherit", font: "inherit", fontWeight: 600, cursor: "pointer" }}>{play ? "Pause" : "Play"}</button>
        </div>
        <div className="rail" role="group" aria-label="Choose a container">
          {SLIDES.map((s, n) => (
            <button key={n} type="button" className={`th${n === i ? (play ? " on run" : " on") : ""}`} onClick={() => go(n)} aria-label={`${s.p.name}, ${s.p.size}`} aria-pressed={n === i}>
              <img src={s.src} alt="" style={{ height: s.thumb }} /><i />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
