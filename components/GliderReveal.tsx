"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Paragliders photo, two motions on two nested elements so they never fight:
 *  - outer .gl-reveal: one-time fade + drift-in (JS-armed, so no flash) once ~30% is on screen;
 *  - inner .gl-glide: scroll-linked float. progress p = how far the photo's centre is from the viewport centre
 *    (-1..1, 0 when centred = the resting look). Moving along the flight line (up-right as you scroll down),
 *    a hair of rotation and scale, eased with a lerp so it keeps drifting a moment after you stop.
 *    Only runs while the photo is near the viewport. Reduced motion: no scroll motion and no reveal motion.
 */
const TRAVEL_X = 34;      // px at p = ±1 (total travel about 2x this, horizontally)
const TRAVEL_Y = 30;      // px at p = ±1 (vertical)
const ROTATE = 1.4;       // deg at p = ±1
const SCALE = 0.018;      // extra scale at the edges (exactly 1 when centred)
const SMOOTH = 0.09;      // lerp factor per frame (smaller = floatier)

export default function GliderReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const glide = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.7 && r.bottom > 0) return;   // already in view on load: no reveal
    el.classList.add("gl-armed");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("gl-in"); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const host = ref.current, g = glide.current;
    if (!host || !g || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cur = 0, raf = 0, near = false;
    const target = () => {
      const b = host.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = ((b.top + b.height / 2) - vh / 2) / (vh / 2 + b.height / 2);
      return Math.max(-1, Math.min(1, p));
    };
    const tick = () => {
      raf = 0;
      const t = target();
      cur += (t - cur) * SMOOTH;
      const done = Math.abs(t - cur) < 0.0004;
      if (done) cur = t;
      const s = 1 + SCALE * Math.abs(cur);
      g.style.transform = `translate3d(${(-cur * TRAVEL_X).toFixed(2)}px, ${(cur * TRAVEL_Y).toFixed(2)}px, 0) rotate(${(-cur * ROTATE).toFixed(3)}deg) scale(${s.toFixed(4)})`;
      if (!done && near) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (near && !raf) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) kick(); }, { rootMargin: "250px 0px" });
    io.observe(host);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => { io.disconnect(); window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return <div ref={ref} className="gl-reveal"><div ref={glide} className="gl-glide">{children}</div></div>;
}
