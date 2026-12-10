import { useEffect, useRef, useState, type PointerEvent } from "react";

export const prefersCalm = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while the element is on screen. With `once`, stays true after the first time. */
export function useInView<T extends Element>(margin = "0px", once = false) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting && once) io.disconnect();
    }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin, once]);
  return [ref, inView] as const;
}

const fromCentre = (e: PointerEvent<HTMLElement>) => {
  const b = e.currentTarget.getBoundingClientRect();
  return [(e.clientX - b.left) / b.width - 0.5, (e.clientY - b.top) / b.height - 0.5];
};
export const parallax = (e: PointerEvent<HTMLElement>) => {
  const [x, y] = fromCentre(e);
  e.currentTarget.style.setProperty("--px", x.toFixed(3));
  e.currentTarget.style.setProperty("--py", y.toFixed(3));
};
export const tilt = (e: PointerEvent<HTMLElement>) => {
  const [x, y] = fromCentre(e);
  e.currentTarget.style.setProperty("--rx", `${(y * -12).toFixed(1)}deg`);
  e.currentTarget.style.setProperty("--ry", `${(x * 14).toFixed(1)}deg`);
};
export const untilt = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};
