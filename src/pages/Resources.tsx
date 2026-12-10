import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContactSection from "@/components/site/ContactSection";
import { ArrowIcon } from "@/components/site/icons";
import { groupPath, photo, product, productPath, type Colour } from "@/data/products";

const Bob = ({ id, colour, width }: { id: string; colour: Colour; width: number }) => (
  <img className="bob" src={photo(product(id), colour)} alt="" loading="lazy" style={{ width: `${width}%`, height: "auto", minWidth: 0 }} />
);
const To = ({ id, children }: { id: string; children: ReactNode }) => <Link to={productPath(product(id))} style={{ color: "inherit" }}>{children}</Link>;

type GuideProps = { bg: string; fg: string; title: string; points: string[]; to: string; cta: string; pictures: ReactNode; flip?: boolean; children: ReactNode };
function Guide({ bg, fg, title, points, to, cta, pictures, flip, children }: GuideProps) {
  const picture = <div className="rv" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 4 }}>{pictures}</div>;
  return (
    <section style={{ background: bg, color: fg, overflow: "hidden" }}>
      <div className="wrap pad two" style={{ alignItems: "center" }}>
        {flip && picture}
        <article className="rv">
          <h2 className="h2">{title}</h2>
          <div style={{ margin: "24px 0", maxWidth: "50ch", fontSize: 20 }}>{children}</div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", maxWidth: "50ch", fontSize: 19, fontWeight: 700 }}>
            {points.map((p) => <li key={p} style={{ padding: "14px 0", borderTop: "2px solid currentColor" }}>{p}</li>)}
          </ul>
          <Link className="bt yellow" to={to} style={{ marginTop: 28 }}>{cta} <ArrowIcon /></Link>
        </article>
        {!flip && picture}
      </div>
    </section>
  );
}

export default function Resources() {
  return (
    <>
      <section className="lift" style={{ background: "#FFC629" }}>
        <div className="wrap pad" style={{ paddingTop: 210 }}>
          <h1 className="h1" style={{ fontSize: "clamp(40px, 8vw, 116px)" }}>
            <span className="ln"><span>{"Choosing the "}</span></span>
            <span className="ln"><span style={{ animationDelay: "0.1s" }}>right container</span></span>
          </h1>
          <p style={{ marginTop: 32, maxWidth: "52ch", fontSize: 21 }}>Short guides for B2B buyers: which drum or can to order, and how it helps you store and move your product.</p>
        </div>
      </section>
      <Guide bg="#1450D2" fg="#FFF" title="How to choose a plastic drum" to={groupPath("drums")} cta="See the drums"
        points={["35 L, 50 L and custom sizes", "Durable, leak-proof HDPE", "Colours to tell contents apart"]}
        pictures={<><Bob id="open" colour="yellow" width={40} /><Bob id="taper" colour="orange" width={46} /></>}>
        <p>Start with capacity, then what goes inside and the standards it has to meet.</p>
        <p style={{ marginTop: 14 }}>For powders and granules, choose an <To id="open">open mouth drum</To> that fills fast, or a <To id="taper">taper drum</To> that empties cleanly. For liquids, a <To id="rocket">rocket drum</To> has a narrow mouth and a tamper-evident cap. For outdoor storage or long journeys, a <To id="double">double layered drum</To> adds strength.</p>
      </Guide>
      <Guide bg="#FFF" fg="#0B2545" title="Why HDPE works for liquids" to={groupPath("cans")} cta="See the cans" flip
        points={["Food-grade and industrial-grade", "Different necks and spouts", "Bulk orders across India"]}
        pictures={<><Bob id="narrow" colour="green" width={36} /><Bob id="deluxe" colour="red" width={50} /></>}>
        <p>HDPE resists chemicals, weighs little and lasts for years.</p>
        <p style={{ marginTop: 14 }}>For edible oil, the <To id="narrow">narrow mouth can</To> is made from food-grade HDPE. For chemicals and lubricants, the <To id="mauser">Mauser jerry can</To> seals securely and takes standard fittings. For high-value liquids, the <To id="deluxe">deluxe can</To> has a three-layer wall.</p>
      </Guide>
      <ContactSection />
    </>
  );
}
