/* How the bottom of the viewport is treated on the HOME page (Erik, 2026-12-04).
   "blur"  = no water, no reflection, no mirror: a soft progressive blur over the bottom zone (components/BottomBlur.tsx). The page dissolves at the bottom edge.
   "water" = the original fixed water band with the mirrored page (components/WaterReflection.tsx), at its original height. One line flips back.
   Other pages are not affected by this flag (they keep the water band and the older bottom blur). */
export const BOTTOM_MODE: "blur" | "water" = "blur";

/* Height of the blur zone: the same as the original (unhalved) fixed bottom band on the home page. A CSS length, also used as --water-h in blur mode
   so the hero copy, ridge, footer padding and the scroll-fade line sit exactly where they did with the band. */
export const BLUR_ZONE_H = "clamp(120px, 20svh, 220px)";
export const BLUR_MAX_PX = 14;        // blur radius at the very bottom edge (0 at the top of the zone); about 10-16 looks soft without smearing
export const LAYERS = 8;              // stacked backdrop-filter layers: more = smoother ramp, a little more GPU work
export const BLUR_CURVE = 1.5;        // > 1 keeps the upper part of the zone gentle and builds up towards the bottom (eased)
export const BLUR_RAMP = 1.6;         // each layer fades in over this many "steps" of the zone, so there are no visible steps or lines
export const BLUR_WASH_A = 0;         // optional very faint cream wash at the very bottom (0 = none; try 0.12)
/* Strength of the blur follows the hero (Erik: the mountain must be SHARP while the hero is in view). Fractions of the hero section's height scrolled away:
   0 strength up to BLUR_START, full strength from BLUR_FULL, smoothstep in between. Scrolling back up brings the sharp mountain back. */
export const BLUR_START = 0.55;
export const BLUR_FULL = 1.05;
