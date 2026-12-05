import type { ReactNode } from "react";

// One hero title for every inner page: bottom-left on the banner, ~2rem above the amber band (same as Songs).
// Left edge comes from globals.css (.hero-title / .hero-sub left = content left edge). Size and vertical position
// live here, as a <style> tag with !important, because globals.css has its own !important font-size and is not hot-reloaded.
// DRAFT for Erik: the subtitle (.hero-sub) now sits ABOVE the title, since the title took the bottom spot.
export const HERO_TITLE_CSS = `
html[data-theme="light"] .hero-title.hero-title-std{top:calc(var(--banner-h) - 2rem)!important;transform:translateY(-100%);font-size:clamp(3rem,8vw,5.5rem)!important;line-height:.95;letter-spacing:.02em;max-width:min(1100px,calc(100vw - 3rem))}
html[data-theme="light"] .hero-sub{top:calc(var(--banner-h) - 2rem - .95 * clamp(3rem,8vw,5.5rem) - .8rem)!important;transform:translateY(-100%)}
`;

export default function HeroTitle({ children }: { children: ReactNode }) {
  return (
    <>
      <style>{HERO_TITLE_CSS}</style>
      <h1 className="font-[family-name:var(--font-cormorant)] font-light hero-title hero-title-std">{children}</h1>
    </>
  );
}
