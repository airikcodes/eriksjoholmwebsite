// Pages that get the landing-page shell: full-screen hero (video + name), then the sticky bar, then the page itself.
// 2026-12-10: Erik wants every page to feel like the same landing page (no "transport" to another page).
// One list, used by: lib/theme-script.ts (data-home / data-inner), PersistentBackground, TopBar and InnerHero.
export const HERO_INNER = ["about", "live", "notes", "shop", "contact", "songs", "concerts", "stories", "book", "works"] as const;
export const HERO_INNER_RE_SRC = "^\\/(?:[a-z]{2}\\/)?(?:" + HERO_INNER.join("|") + ")(?:\\/|$)";
export const HERO_INNER_RE = new RegExp(HERO_INNER_RE_SRC);
/** Which bar word is lit on an inner page. */
export function barTabFor(pathname: string): "songs" | "concerts" | "stories" | "info" {
  const m = pathname.match(/^\/(?:[a-z]{2}\/)?([a-z]+)/);
  const seg = m ? m[1] : "";
  return seg === "songs" || seg === "works" ? "songs" : seg === "concerts" ? "concerts" : seg === "stories" ? "stories" : "info";
}
