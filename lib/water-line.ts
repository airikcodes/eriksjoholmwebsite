/* The line above which content may fade in. Normally the top of the fixed water band at the bottom of the viewport (WaterReflection);
   in carousel water mode (html[data-water="carousel"]) there is no fixed band, so it is just the viewport bottom minus a small margin. */
export const WATER_EXTRA_PX = 24;   // a little extra above the band so a block never starts while it still touches the water
export const NO_BAND_MARGIN_PX = 48;   // carousel mode: plain bottom-of-viewport line with a small margin
export function waterLinePx(): number {
  if (document.documentElement.getAttribute("data-water") === "carousel") return NO_BAND_MARGIN_PX;
  const band = document.querySelector<HTMLElement>(".water");
  return (band?.offsetHeight ?? 0) + WATER_EXTRA_PX;
}
/** IntersectionObserver rootMargin whose bottom edge is the water line. */
export function waterMargin(): string {
  return `0px 0px -${waterLinePx()}px 0px`;
}
