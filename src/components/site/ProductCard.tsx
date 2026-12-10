import { useState } from "react";
import { Link } from "react-router-dom";
import { DEEP, HEX, TINT, altText, cap, photo, productPath, type Colour, type Product } from "@/data/products";
import { tilt, untilt } from "./hooks";
import { ArrowIcon } from "./icons";

export function Swatches({ product, value, onPick }: { product: Product; value: Colour; onPick: (c: Colour) => void }) {
  return (
    <div className="sws" role="group" aria-label={`${product.name} colours`}>
      {product.colours.map((c) => (
        <button key={c} type="button" className="sw" onClick={() => onPick(c)} aria-label={cap(c)} aria-pressed={c === value}>
          <span className={c === value ? "dot on" : "dot"} style={{ background: HEX[c] }} />
        </button>
      ))}
    </div>
  );
}

export default function ProductCard({ product: p }: { product: Product }) {
  const [colour, setColour] = useState<Colour>(p.defaultColour);
  const pet = !p.colours.length;
  const to = productPath(p);
  const label = `${p.name}, ${p.size}: see details`;
  return (
    <article className={pet ? "card pet rv" : "card rv"}>
      {pet ? (
        <Link className="tl" to={to} aria-label={label} style={{ aspectRatio: "auto", flex: "1 1 300px", background: "#E3EAF1" }}>
          <img className="cover" src={photo(p)} alt={altText(p)} width={900} height={433} loading="lazy" />
          <span className="plus" aria-hidden="true"><ArrowIcon /></span>
        </Link>
      ) : (
        <Link className="tl" to={to} state={{ colour }} aria-label={label} onPointerMove={tilt} onPointerLeave={untilt} style={{ background: TINT[colour] }}>
          <span className="wm" aria-hidden="true" style={{ color: DEEP[colour] }}>{p.litres}<i className="lt">L</i></span>
          <img key={colour} className="ci" src={photo(p, colour)} alt={altText(p, colour)} loading="lazy" />
          <span className="plus" aria-hidden="true"><ArrowIcon /></span>
        </Link>
      )}
      <div className="cardh"><h3><Link to={to}>{p.name}</Link></h3><span>{p.size}</span></div>
      <p style={pet ? { marginBottom: 48 } : undefined}>{p.blurb}</p>
      {!pet && <Swatches product={p} value={colour} onPick={setColour} />}
    </article>
  );
}
