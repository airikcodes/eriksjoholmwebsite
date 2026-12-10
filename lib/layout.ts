import type { CSSProperties } from "react";

/**
 * One content width for every page. Two tiers, one shared LEFT EDGE.
 *
 *  WIDE  (cards, grids, galleries, album rows): the Stories container,
 *        1100px border-box, centred, 1.5rem side padding.
 *  PROSE (text blocks): a narrower reading column that is NOT centred on its
 *        own. It sits at the same left edge as the wide container at every
 *        viewport width, so the two tiers line up.
 *
 * Content left edge = max(1.5rem, (viewport - 1100px) / 2 + 1.5rem). That is the
 * same formula globals.css uses for .hero-title / .hero-sub (keep them in sync).
 *
 * Use as `<div style={WIDE_BOX}>` / `<div style={PROSE_BOX}>`, or <PageContainer>.
 * (Inline styles on purpose: edits to globals.css are not hot-reloaded.)
 */
export const CONTENT_MAX = 1100;   // px, includes the side padding (border-box)
export const PROSE_MAX = 760;      // px of reading width // DRAFT for Erik: text column, was 640-720
export const SIDE_PAD = "1.5rem";

export const WIDE_BOX: CSSProperties = {
  maxWidth: `${CONTENT_MAX}px`,
  margin: "0 auto",
  padding: `0 ${SIDE_PAD}`,
  width: "100%",
};

export const PROSE_BOX: CSSProperties = {
  // padding is inside the box, so add it to the max width; left margin pins it to the wide container's left edge
  maxWidth: `calc(${PROSE_MAX}px + 2 * ${SIDE_PAD})`,
  marginLeft: "auto",   // centred, like About (Erik, 2026-12-07)
  marginRight: "auto",
  padding: `0 ${SIDE_PAD}`,
  width: "100%",
};

/** Hero banner height shared by every inner page: two thirds of the viewport at any size, the rest shows the start of the content. Set as ['--banner-h'] on <main>. */
export const HERO_BANNER_H = "66.67svh";

/**
 * Three type levels for song, storytelling and concert pages (Erik 2026-12-10, "like Es Devlin"): ONE sans font.
 *  1  TITLE: big bold (h1, also the hero banner title)
 *  2  SUB:   bold subtitle / section heading (h2, h3, dt, anything marked .t3-sub, old 0.35em eyebrows)
 *  3  TEXT:  regular text, everything else
 * Put className="t3" on <main> and render <style>{TYPE_SCALE_CSS}</style>. !important beats the old inline styles on purpose.
 */
export const TYPE_SCALE_CSS = `
.t3 h1{font-family:var(--font-inter)!important;font-weight:700!important;font-size:clamp(1.6rem,4.2vw,2.3rem)!important;line-height:1.1!important;letter-spacing:.01em!important;text-transform:none!important;font-style:normal!important;color:var(--color-ink-primary)!important}
.t3 :is(h2,h3,dt,.t3-sub),.t3 [style*="letter-spacing: 0.35em"],.t3 [style*="letter-spacing: 0.32em"]{font-family:var(--font-inter)!important;font-weight:700!important;font-size:1.1rem!important;line-height:1.35!important;letter-spacing:0!important;text-transform:none!important;font-style:normal!important;color:var(--color-ink-primary)!important}
.t3 :is(p,li,dd,blockquote,figcaption,cite,address):not(.t3-sub):not([style*="letter-spacing: 0.35em"]):not([style*="letter-spacing: 0.32em"]):not(.page-banner-head *),.t3 :is(a,span):not(.show-cta):not(.ink-btn):not(.back-nav *):not(.t3-sub):not(.page-banner-head *):not(button *){font-family:var(--font-inter)!important;font-weight:400!important;font-size:1rem!important;line-height:1.7!important;letter-spacing:0!important;text-transform:none!important;font-style:normal!important}
.t3 :is(p,li,dd,blockquote,figcaption):not(.t3-sub):not(.page-banner-head *){color:var(--color-ink-body)!important}
/* 2026-12-10: running text is justified with automatic hyphenation (lang is set on <html>), so no wide gaps; lyrics (pre-line) and centred lines stay as they are */
.t3 :is(p,li,dd,blockquote):not(.t3-sub):not([style*="pre-line"]):not([style*="text-align: center"]):not([style*="text-align:center"]):not([style*="letter-spacing"]){text-align:justify!important;text-justify:inter-word;hyphens:auto!important;-webkit-hyphens:auto!important;hyphenate-limit-chars:6 3 3;overflow-wrap:break-word}
`;
