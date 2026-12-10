import { useEffect, useState, type CSSProperties } from "react";
import { prefersCalm, useInView } from "./hooks";

const STEPS = [
  { name: "Melt", text: "Blue plastic granules drop into the hopper. Heat turns them into a thick melt.", ms: 4200 },
  { name: "Drop", text: "A thick, hollow pipe of hot plastic comes down between two halves of a steel mould.", ms: 3000 },
  { name: "Blow", text: "The mould shuts. Air pushes the pipe outwards until it fills the drum shape.", ms: 4200 },
  { name: "Release", text: "The mould opens and a finished drum comes out, ready to be trimmed and tested.", ms: 3000 },
];

// Granules, resting in four rows inside the hopper.
const PELLETS = [66, 53, 40, 27].flatMap((y, r) => {
  const left = 190 + (44 * (y - 8)) / 70 + 12;
  const count = 6 + r;
  return Array.from({ length: count }, (_, j) => {
    const x = Math.round(left + (j * (560 - 2 * left)) / (count - 1));
    return {
      x, y,
      fill: (j + r) % 3 ? "#2E6BFF" : "#6C9BFF",
      style: {
        "--d": `${(r * 0.32 + ((j * 5) % count) * 0.055).toFixed(2)}s`,
        "--e": `${(r * 0.28 + Math.abs(j - (count - 1) / 2) * 0.03).toFixed(2)}s`,
        "--x": `${280 - x}px`,
        "--y": `${104 - y}px`,
      } as CSSProperties,
    };
  });
});
const DRUM = "M222 190 C204 240 200 330 206 400 C208 440 216 452 224 458 H336 C344 452 352 440 354 400 C360 330 356 240 338 190 Z";

export default function Machine() {
  const [ref, inView] = useInView<HTMLElement>("-20% 0px");
  const [step, setStep] = useState(-1); // -1 until the section is first seen
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!inView || !auto) return;
    if (prefersCalm()) {
      setStep(3);
      setAuto(false);
      return;
    }
    if (step < 0) {
      setStep(0);
      return;
    }
    const t = setTimeout(() => setStep((step + 1) % 4), STEPS[step].ms);
    return () => clearTimeout(t);
  }, [inView, auto, step]);

  return (
    <section id="made" ref={ref} style={{ background: "#0B2545", color: "#FFF" }}>
      <div className="wrap pad two" style={{ alignItems: "center" }}>
        <div className="rv">
          <h2 className="h2">How a drum is made</h2>
          <div style={{ marginTop: 40, minHeight: 372 }}>
            {STEPS.map((s, i) => (
              <button key={s.name} type="button" className={i === Math.max(step, 0) ? "st on" : "st"} aria-pressed={i === step} onClick={() => { setAuto(false); setStep(i); }}>
                <b>{s.name}</b><span className="tx"><span>{s.text}</span></span>
                <i style={{ "--t": `${s.ms / 1000 - 0.1}s` } as CSSProperties} />
              </button>
            ))}
          </div>
        </div>
        <div className="rv">
          <svg className={step < 0 ? "mk" : `mk s${step}`} viewBox="0 -46 560 576" role="img" aria-label="Animated drawing: blue granules melt, a thick hollow pipe drops, the mould shuts, air blows the pipe into a drum, the mould opens">
            <defs>
              <clipPath id="mk-c"><rect x="200" y="160" width="160" height="340" /></clipPath>
              <linearGradient id="mk-g" gradientUnits="userSpaceOnUse" x1="248" y1="0" x2="312" y2="0"><stop offset="0" stopColor="#1B55DC" /><stop offset="0.3" stopColor="#5C8DFF" /><stop offset="0.6" stopColor="#2E6BFF" /><stop offset="1" stopColor="#1546B8" /></linearGradient>
            </defs>
            <rect x="0" y="516" width="560" height="10" rx="5" fill="#29497A" />
            <path d="M190 8H370L326 78H234Z" fill="#14355F" />
            <g className="pel">{PELLETS.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r="6.5" fill={c.fill} style={c.style} />)}</g>
            <path d="M190 8L234 78H326L370 8" fill="none" stroke="#A9BCD6" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
            <rect x="220" y="76" width="120" height="66" rx="8" fill="#C9D6E8" />
            <rect x="256" y="84" width="48" height="50" rx="6" fill="#14355F" />
            <rect className="melt" x="256" y="84" width="48" height="50" rx="6" fill="#2E6BFF" />
            <g className="heat">{[230, 314].flatMap((x) => [88, 104, 120].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="16" height="10" rx="5" fill="#FF7A1A" />))}</g>
            <path d="M436 96C400 96 396 152 322 152" fill="none" stroke="#7F97BB" strokeWidth="9" strokeLinecap="round" />
            <circle cx="470" cy="92" r="38" fill="#FFF" stroke="#A9BCD6" strokeWidth="8" />
            <path d="M447 103A26 26 0 1 1 493 103" fill="none" stroke="#C9D6E8" strokeWidth="6" strokeLinecap="round" />
            <path className="ndl" d="M470 92V70" stroke="#D8262C" strokeWidth="5" strokeLinecap="round" />
            <circle cx="470" cy="92" r="5" fill="#0B2545" />
            <g clipPath="url(#mk-c)">
              <rect className="neck" x="248" y="150" width="64" height="44" fill="url(#mk-g)" />
              <g className="pipe"><rect x="248" y="150" width="64" height="320" fill="url(#mk-g)" /><ellipse cx="280" cy="470" rx="32" ry="10" fill="#5C8DFF" /><ellipse cx="280" cy="470" rx="22" ry="6" fill="#0B2545" /></g>
            </g>
            <path d="M238 140H322L316 164H244Z" fill="#8FA6C6" />
            <g className="drum">
              <path className="shape" d={DRUM} fill="#2E6BFF" />
              <g className="rib"><path d="M203 262C250 274 310 274 357 262M203 372C250 384 310 384 357 372" fill="none" stroke="#1450D2" strokeWidth="7" /><path d="M232 212C222 270 222 360 230 430" fill="none" stroke="#8FB2FF" strokeWidth="10" strokeLinecap="round" /></g>
              <rect className="rib lid" x="214" y="180" width="132" height="22" rx="8" fill="#0A3DB0" />
            </g>
            <g className="air" fill="none" stroke="#FFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
              <g className="dn"><path d="M266 206l14 13 14-13M266 232l14 13 14-13" /></g>
              <g className="out l"><path d="M262 300h-18m8-9-9 9 9 9M262 370h-18m8-9-9 9 9 9" /></g>
              <g className="out r"><path d="M298 300h18m-8-9 9 9-9 9M298 370h18m-8-9 9 9-9 9" /></g>
            </g>
            <g className="ml"><path d="M84 168H280V178C252 178 226 182 222 190C204 240 200 330 206 400C208 440 216 458 232 466H280V506H84Z" fill="#A9BCD6" /><path d="M84 168H122V506H84Z" fill="#7F97BB" /></g>
            <g className="mr"><path d="M476 168H280V178C308 178 334 182 338 190C356 240 360 330 354 400C352 440 344 458 328 466H280V506H476Z" fill="#A9BCD6" /><path d="M476 168H438V506H476Z" fill="#7F97BB" /></g>
          </svg>
        </div>
      </div>
    </section>
  );
}
