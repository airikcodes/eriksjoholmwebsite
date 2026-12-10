/* Bottom block of every inner page. 2026-12-07: "Next: <following page>" was replaced by Home / Index links and then removed altogether;
   the hamburger menu is the way to move around. What remains is an empty spacer that keeps the end of the page clear of the fixed bottom band.
   The props are kept so the pages that render this block need no change. */
export type NextKey = "about" | "songs" | "concerts" | "stories" | "live" | "notes" | "shop" | "contact";

export default function NextPage(_props: { current?: NextKey; locale?: string; nav?: Record<string, string> }) {
  void _props;
  return <div className="next-page-wrap" aria-hidden="true" />;
}
