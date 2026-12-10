import { useEffect, useState, type ReactNode } from "react";
import { EMAIL, EXT, MAPS_URL, PHONE, PHONE2, WHATSAPP_URL } from "@/lib/site";
import { useInView } from "./hooks";
import { ArrowIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

/** Illustrated map. The drawing loads when it nears the screen, so it doesn't slow the page. */
function CityMap() {
  const [ref, near] = useInView<HTMLDivElement>("0px 0px -60px 0px", true);
  const [svg, setSvg] = useState("");
  useEffect(() => {
    if (near) import("@/assets/city-map.svg?raw").then((m) => setSvg(m.default)).catch(() => {});
  }, [near]);
  return <div ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0 }} dangerouslySetInnerHTML={{ __html: svg }} />;
}

type TileProps = { href: string; bg: string; fg: string; icon: ReactNode; label: string; children: ReactNode; external?: boolean };
const Tile = ({ href, bg, fg, icon, label, children, external }: TileProps) => (
  <a className="tile" href={href} {...(external ? EXT : {})} style={{ background: bg, color: fg }}>
    <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><span className="tico">{icon}</span><span className="go"><ArrowIcon /></span></span>
    <span><small>{label}</small><strong>{children}</strong></span>
  </a>
);

export default function ContactSection({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section id="contact" className={page ? "lift" : undefined}>
      <div className="wrap pad" style={page ? { paddingTop: 190 } : undefined}>
        <Heading className="h2 rv">{page ? "Contact GoodWill Plast" : "Reach the factory"}</Heading>
        <a className="map" href={MAPS_URL} {...EXT} style={{ marginTop: 48 }}>
          <CityMap />
          <span className="mc">
            <span style={{ display: "block", fontSize: 27, lineHeight: 1.12, fontWeight: 800 }}>647, Phase-2, Barhi Industrial Area</span>
            <span className="muted" style={{ display: "block", margin: "8px 0 18px", fontSize: 18 }}>Sonepat, Haryana 131101</span>
            <span className="bt blue" style={{ display: "flex" }}><PinIcon />Open in Google Maps</span>
          </span>
        </a>
        <div className="ct4">
          <Tile href={PHONE.tel} bg="#1450D2" fg="#FFF" icon={<PhoneIcon />} label="Call sales">{PHONE.text}</Tile>
          <Tile href={PHONE2.tel} bg="#CFE0FF" fg="#0B2545" icon={<PhoneIcon />} label="Second line">{PHONE2.text}</Tile>
          <Tile href={WHATSAPP_URL} bg="#CDEFD0" fg="#0B2545" icon={<WhatsAppIcon />} label="WhatsApp" external>Message us</Tile>
          <Tile href={`mailto:${EMAIL}`} bg="#FFC629" fg="#0B2545" icon={<MailIcon />} label="Email">goodwillplast2015<br />@gmail.com</Tile>
        </div>
        <p className="muted" style={{ marginTop: 24, fontSize: 18 }}>Open Monday to Saturday, 9 am to 6 pm. Closed Sunday.</p>
      </div>
    </section>
  );
}
