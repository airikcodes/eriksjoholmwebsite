import { BLUR_CURVE, BLUR_MAX_PX, BLUR_RAMP, BLUR_WASH_A, BLUR_ZONE_H, LAYERS } from "@/lib/bottom-mode";

/* Progressive blur over the bottom of the viewport (home page, BOTTOM_MODE "blur"; see lib/bottom-mode.ts). Fixed, pointer-events none, no layout effect.
   LAYERS stacked backdrop-filter layers, each masked by a gradient that fades it in lower down the zone. Each layer sees the layers beneath it, so blurs add up
   in quadrature: layer i gets the blur that brings the TOTAL radius at its depth to BLUR_MAX_PX * ((i+1)/LAYERS)^BLUR_CURVE. 0 px at the top, MAX at the bottom edge. */
export default function BottomBlur() {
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
      <style>{`html[data-bottom="blur"][data-home]{--water-h:${BLUR_ZONE_H};--blur-zone-h:${BLUR_ZONE_H}}`}</style>
      <div className="bottom-blur" aria-hidden="true">
        {layers.map((l, i) => (
          <div key={i} className="bottom-blur-layer"
            style={{ backdropFilter: `blur(${l.px.toFixed(2)}px)`, WebkitBackdropFilter: `blur(${l.px.toFixed(2)}px)`, maskImage: l.mask, WebkitMaskImage: l.mask }} />
        ))}
        {BLUR_WASH_A > 0 && <div className="bottom-blur-wash" style={{ background: `linear-gradient(to bottom, rgba(247,243,238,0), rgba(247,243,238,${BLUR_WASH_A}))` }} />}
      </div>
    </>
  );
}
