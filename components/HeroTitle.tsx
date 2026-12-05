"use client";

import { useLayoutEffect, type ReactNode } from "react";

// One hero title for every inner page: bottom-left on the banner, ~2rem above the amber band (same as Songs).
// Left edge comes from globals.css (.hero-title / .hero-sub left = content left edge). Size and vertical position
// live here, as a <style> tag with !important, because globals.css has its own !important font-size and is not hot-reloaded.
// Order in the banner: title first, subtitle (.hero-sub) directly under it. The whole block is anchored at the bottom offset (banner bottom - 2rem):
// the subtitle's bottom edge sits there and the title sits above it by the subtitle's measured height (+ a small gap), so pages without a subtitle keep the title at the old spot.
export const HERO_TITLE_CSS = `
html[data-theme="light"] .hero-title.hero-title-std{top:calc(var(--banner-h) - 2rem - var(--hero-sub-h,0px) - var(--hero-sub-gap,0px))!important;transform:translateY(-100%);font-size:clamp(2rem,min(8vw,12svh),5.5rem)!important;line-height:.95;letter-spacing:.02em;max-width:min(1100px,calc(100vw - 3rem))}
html[data-theme="light"] .hero-sub{top:calc(var(--banner-h) - 2rem)!important;transform:translateY(-100%)}
`;

export default function HeroTitle({ children }: { children: ReactNode }) {
  // The subtitle is a separate absolutely positioned element (it bottom-anchors at banner bottom - 2rem); the title sits above it,
  // so tell the title how tall the subtitle is (0 when the page has none). A long subtitle wraps to two lines; titles grow upward.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const sub = document.querySelector<HTMLElement>(".hero-sub");
    const set = () => {
      const h = sub ? sub.offsetHeight : 0;
      root.style.setProperty("--hero-sub-h", `${h}px`);
      root.style.setProperty("--hero-sub-gap", h ? ".8rem" : "0px");
    };
    set();
    const ro = new ResizeObserver(set);
    if (sub) ro.observe(sub);
    window.addEventListener("resize", set);
    return () => { ro.disconnect(); window.removeEventListener("resize", set); root.style.removeProperty("--hero-sub-h"); root.style.removeProperty("--hero-sub-gap"); };
  }, [children]);
  return (
    <>
      <style>{HERO_TITLE_CSS}</style>
      <h1 className="font-[family-name:var(--font-cormorant)] font-light hero-title hero-title-std">{children}</h1>
    </>
  );
}
