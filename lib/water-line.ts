/* The line above which content may fade in (the bottom edge of the reveal zone).
   blur mode (html[data-bottom="blur"], lib/bottom-mode.ts): the top of the bottom blur zone.
   water band: the top of the fixed water band plus a little air. Carousel water mode (dormant): the viewport bottom minus a small margin. */
export const WATER_EXTRA_PX = 24;   // a little extra above the band so a block never starts while it still touches the water
export const NO_BAND_MARGIN_PX = 48;   // carousel mode: plain bottom-of-viewport line with a small margin
export function waterLinePx(): number {
  const root = document.documentElement;
  if (root.getAttribute("data-bottom") === "blur") return document.querySelector<HTMLElement>(".bottom-blur")?.offsetHeight ?? 0;   // top of the blur zone
  if (root.getAttribute("data-water") === "carousel") return NO_BAND_MARGIN_PX;
  const band = document.querySelector<HTMLElement>(".water");
  return (band?.offsetHeight ?? 0) + WATER_EXTRA_PX;
}
/** IntersectionObserver rootMargin whose bottom edge is the water line. */
export function waterMargin(): string {
  return `0px 0px -${waterLinePx()}px 0px`;
}
