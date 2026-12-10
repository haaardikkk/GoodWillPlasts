import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { DEEP, GROUPS, HEX, PRODUCTS, TINT, cap, inGroup, photo, product, type Colour, type Product } from "@/data/products";
import { EXT, mailto, whatsapp } from "@/lib/site";
import { MailIcon, WhatsAppIcon } from "./icons";

const isPet = (p: Product) => !p.colours.length;

function Thumb({ p, colour = p.defaultColour }: { p: Product; colour?: Colour }) {
  return (
    <span className="dt" aria-hidden="true" style={{ background: isPet(p) ? "#E3EAF1" : TINT[colour] }}>
      <img src={photo(p, colour)} alt="" loading="lazy" style={isPet(p) ? { width: "100%", height: "100%", objectFit: "cover" } : undefined} />
    </span>
  );
}

function ContainerMenu({ value, colour, onPick }: { value: string; colour: Colour; onPick: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const current = product(value);

  useEffect(() => {
    if (!open || !list.current) return;
    const option = list.current.querySelector(`#q-o-${PRODUCTS[active].id}`);
    if (!option) return;
    const a = option.getBoundingClientRect();
    const b = list.current.getBoundingClientRect();
    if (a.top < b.top + 44) list.current.scrollTop -= b.top + 44 - a.top;
    if (a.bottom > b.bottom - 8) list.current.scrollTop += a.bottom - b.bottom + 8;
  }, [open, active]);

  const show = () => {
    setActive(PRODUCTS.indexOf(current));
    setOpen(true);
  };
  const choose = (id: string) => {
    onPick(id);
    setOpen(false);
    button.current?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const { key } = e;
    if (key === "Escape" || key === "Tab") return setOpen(false);
    const opens = ["Enter", " ", "ArrowDown", "ArrowUp"].includes(key);
    if (!opens && key !== "Home" && key !== "End") return;
    if (!open) {
      if (!opens) return;
      e.preventDefault();
      return show();
    }
    e.preventDefault();
    if (key === "Enter" || key === " ") return choose(PRODUCTS[active].id);
    const last = PRODUCTS.length - 1;
    setActive(key === "Home" ? 0 : key === "End" ? last : Math.max(0, Math.min(last, active + (key === "ArrowDown" ? 1 : -1))));
  };

  return (
    <div className="col" style={{ gap: 8 }}>
      <span id="q-l" style={{ fontWeight: 700 }}>Container</span>
      {open && <div aria-hidden="true" onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 29 }} />}
      <div className={open ? "dd on" : "dd"}>
        <button ref={button} type="button" id="q-p" className="db" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls="q-list" aria-activedescendant={open ? `q-o-${PRODUCTS[active].id}` : undefined} aria-labelledby="q-l q-p" onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}>
          <Thumb p={current} colour={colour} /><span className="dn">{current.name}</span><span className="dl">{current.size}</span>
          <svg className="dv" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
        </button>
        {open && (
          <div ref={list} id="q-list" className="dm" role="listbox" aria-labelledby="q-l">
            {GROUPS.map((g) => (
              <div key={g.slug} role="group" aria-label={g.tab}>
                <div className="dg" aria-hidden="true">{g.tab}</div>
                {inGroup(g.slug).map((p) => (
                  <div key={p.id} id={`q-o-${p.id}`} role="option" aria-selected={p.id === value} className={`do${p.id === value ? " sel" : ""}${PRODUCTS[active] === p ? " act" : ""}`} onClick={() => choose(p.id)}>
                    <Thumb p={p} /><span className="dn">{p.name}</span><span className="dl">{p.size}</span>
                    <svg className="dk" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1450D2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4.5 4.5L19 7" /></svg>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function QuoteBuilder() {
  const { state } = useLocation();
  const [id, setId] = useState("open");
  const [picked, setColour] = useState<Colour>("blue");
  const [quantity, setQuantity] = useState(500);
  const [who, setWho] = useState("");

  // Arriving from a product page's "Quote this" button.
  useEffect(() => {
    const q = (state as { quote?: { id: string; colour: Colour } } | null)?.quote;
    if (q && product(q.id)) {
      setId(q.id);
      setColour(q.colour);
    }
  }, [state]);

  const p = product(id);
  const pet = isPet(p);
  const colour = p.colours.includes(picked) ? picked : p.defaultColour;
  const message = `Hello GoodWill Plast, please quote ${quantity} ${pet ? "" : `${colour} `}${p.name}s${pet ? "" : ` (${p.size})`}.${who.trim() ? ` From ${who.trim()}.` : ""}`;

  return (
    <section id="quote" style={{ background: "#FFC629" }}>
      <div className="wrap pad two">
        <div className="col" style={{ gap: 23 }}>
          <h2 className="h2 rv">Build your quote</h2>
          <ContainerMenu value={id} colour={colour} onPick={setId} />
          {!pet && (
            <div>
              <div style={{ fontWeight: 700, marginBottom: 8 }}>Colour: {cap(colour)}</div>
              <div className="row" role="group" aria-label="Colour">
                {p.colours.map((c) => <button key={c} type="button" className="qsw" aria-label={cap(c)} aria-pressed={c === colour} onClick={() => setColour(c)} style={{ background: HEX[c], boxShadow: c === colour ? "0 0 0 3px #0B2545" : "0 0 0 1px #8A6D12" }} />)}
              </div>
            </div>
          )}
          <div className="col" style={{ gap: 4 }}>
            <label htmlFor="q-n" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontWeight: 700 }}>Quantity<span style={{ fontSize: 34, lineHeight: 1.2, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{quantity}</span></label>
            <input id="q-n" type="range" min={50} max={5000} step={50} value={quantity} onChange={(e) => setQuantity(+e.target.value)} style={{ width: "100%", height: 44, margin: 0, accentColor: "#0B2545", cursor: "pointer" }} />
          </div>
          <label className="lab">Your name and city<input className="inp" type="text" value={who} onChange={(e) => setWho(e.target.value)} /></label>
        </div>
        <div className="col rv" style={{ justifyContent: "center", gap: 20 }}>
          <div className="qs qbox" style={{ background: TINT[colour] }}>
            {pet ? <img className="cover" src={photo(p)} alt="" /> : (
              <>
                <span aria-hidden="true" className={`qw d${p.litres.length}`} style={{ color: DEEP[colour] }}>{p.litres}<i className="lt">L</i></span>
                <img key={id + colour} className="qi" src={photo(p, colour)} alt="" loading="lazy" />
              </>
            )}
          </div>
          <p className="msg" aria-live="polite">{message}</p>
          <div className="row">
            <a className="bt navy" href={whatsapp(message)} {...EXT} style={{ flex: "1 1 240px" }}><WhatsAppIcon />Send on WhatsApp</a>
            <a className="bt line" href={mailto("Quote request", message)} style={{ flex: "1 1 200px", color: "#0B2545" }}><MailIcon />Send by email</a>
          </div>
          <p>Prefer a form? <Link to="/contact#message" style={{ color: "#0B2545", fontWeight: 700 }}>Send us a message</Link></p>
        </div>
      </div>
    </section>
  );
}
