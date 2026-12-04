"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { BLUR_CURVE, BLUR_FULL, BLUR_MAX_PX, BLUR_RAMP, BLUR_START, BLUR_WASH_A, BLUR_ZONE_H, LAYERS } from "@/lib/bottom-mode";

/* Progressive blur over the bottom of the viewport (home page, BOTTOM_MODE "blur"; see lib/bottom-mode.ts). Fixed, pointer-events none, no layout effect.
   LAYERS stacked backdrop-filter layers, each masked by a gradient that fades it in lower down the zone. Each layer sees the layers beneath it, so blurs add up
   in quadrature: layer i gets the blur that brings the TOTAL radius at its depth to BLUR_MAX_PX * ((i+1)/LAYERS)^BLUR_CURVE. 0 px at the top, MAX at the bottom edge. */
export default function BottomBlur() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();   // re-measure when the route changes (layout-level component)
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const hero = document.querySelector<HTMLElement>(".hero-section, .page-photo-wrap");
      const h = hero ? hero.offsetHeight : 0;
      let k = 1;                                        // no hero on this page: full strength
      if (h > 0) {
        const t = (window.scrollY - BLUR_START * h) / Math.max(1, (BLUR_FULL - BLUR_START) * h);
        const c = Math.min(1, Math.max(0, t));
        k = c * c * (3 - 2 * c);                        // smoothstep: eased in, no hard switch
      }
      el.style.setProperty("--bb", k.toFixed(3));       // per-layer opacity (not on the wrapper: opacity there would kill the backdrop-filter)
      el.style.visibility = k < 0.002 ? "hidden" : "visible";   // zero strength = no GPU work
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    const t = window.setTimeout(update, 600);           // after layout/fonts settle
    return () => { window.removeEventListener("scroll", req); window.removeEventListener("resize", req); window.clearTimeout(t); if (raf) cancelAnimationFrame(raf); };
  }, [pathname]);
  const N = Math.max(2, LAYERS);
  const step = 100 / (N + 1);          // where each layer begins to fade in (% of the zone height, from the top)
  const ramp = step * BLUR_RAMP;       // how long that fade-in lasts
  const layers = Array.from({ length: N }, (_, i) => {
    const total = BLUR_MAX_PX * Math.pow((i + 1) / N, BLUR_CURVE);
    const prev = i === 0 ? 0 : BLUR_MAX_PX * Math.pow(i / N, BLUR_CURVE);
    const px = Math.sqrt(Math.max(0.0001, total * total - prev * prev));
    const from = i * step, to = Math.min(100, from + ramp);
    const mask = `linear-gradient(to bottom, transparent ${from.toFixed(2)}%, #000 ${to.toFixed(2)}%)`;
    return { px, mask };
  });
  return (
    <>
      <style>{`html[data-bottom="blur"]{--blur-zone-h:${BLUR_ZONE_H}}html[data-bottom="blur"][data-home]{--water-h:${BLUR_ZONE_H}}`}</style>
      <div ref={ref} className="bottom-blur" aria-hidden="true" style={{ visibility: "hidden" }}>
        {layers.map((l, i) => (
          <div key={i} className="bottom-blur-layer"
            style={{ backdropFilter: `blur(${l.px.toFixed(2)}px)`, WebkitBackdropFilter: `blur(${l.px.toFixed(2)}px)`, maskImage: l.mask, WebkitMaskImage: l.mask }} />
        ))}
        {BLUR_WASH_A > 0 && <div className="bottom-blur-wash" style={{ background: `linear-gradient(to bottom, rgba(247,243,238,0), rgba(247,243,238,${BLUR_WASH_A}))` }} />}
      </div>
    </>
  );
}
