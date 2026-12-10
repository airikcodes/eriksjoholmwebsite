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
