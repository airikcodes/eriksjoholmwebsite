"use client";

import { useEffect } from "react";

/* Scroll-linked rise of the mountain ridge over the carousel photo (desktop). Sets --ridge-lift (px) on .ts-wrap; the CSS translates the whole block (ridge, path section, everything below) up by it, so the gap ridge-to-heading never changes and no blank area opens;
   translateY(-lift) and stretches the ridge's cream foot by the same amount, so no gap opens beneath it.
   lift = 0.6 * vh * sin(pi * s)^2:  s = (scroll beyond the carousel top) / (distance from carousel top to the path section's top - 55% of the viewport).
   0 at rest (carousel at the top of the viewport: mountain clear of the caption), 0 again where the path section sits in its natural place,
   peak in between when the snow covers the photo. Transform only, one rAF per scroll tick; off with prefers-reduced-motion and on phones. */
export default function MountainRise() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pick = (sel: string) => ([...document.querySelectorAll(sel)] as HTMLElement[]).find((e) => !e.closest(".water")) ?? null;
    const wrap = pick(".home-carousel"), ts = pick(".ts-wrap"), ridge = pick(".ridge");
    if (!wrap || !ts || !ridge) return;
    let raf = 0, last = -1;
    const calc = () => {
      raf = 0;
      let lift = 0;
      if (!mq.matches && window.innerWidth >= 700) {
        const wt = wrap.getBoundingClientRect().top, tt = ts.getBoundingClientRect().top + Math.max(0, last);   // + the lift already applied = untransformed top
        const u = Math.max(0, -wt);
        const span = Math.max(1, (tt - wt) - 0.55 * window.innerHeight);
        const s = Math.min(1, u / span);
        const sn = Math.sin(Math.PI * s);
        lift = 0.6 * window.innerHeight * sn * sn;
      }
      if (Math.abs(lift - last) > 0.5) {
        last = lift;
        ts.style.transform = lift > 0.5 ? `translate3d(0, ${(-lift).toFixed(1)}px, 0)` : "";   // only while rising, so a resting page has no transform (fixed descendants keep working)
      }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); ts.style.transform = ""; };
  }, []);
  return null;
}
