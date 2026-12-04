/* The water band at the bottom of the viewport (WaterReflection) shows a mirrored copy of the page; content should only fade in once it is above that line. */
export const WATER_EXTRA_PX = 24;   // a little extra above the band so a block never starts while it still touches the water
export function waterLinePx(): number {
  const band = document.querySelector<HTMLElement>(".water");
  return (band?.offsetHeight ?? 0) + WATER_EXTRA_PX;
}
/** IntersectionObserver rootMargin whose bottom edge is the water line. */
export function waterMargin(): string {
  return `0px 0px -${waterLinePx()}px 0px`;
}
