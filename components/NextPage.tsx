import Link from "next/link";
import RevealSection from "@/components/RevealSection";
import { DEFAULT_LOCALE } from "@/lib/locales";

/* "Next" block at the bottom of every inner page: follows the menu order (About, Songs, Stories, Tour, Notes, Shop, Contact) and the last page loops back to About.
   Whole block is one link; label and arrow use existing nav strings plus the single new word "Next" (English for now, see Claude outputs/translation_todo.md). */
const ORDER = ["about", "songs", "stories", "live", "notes", "shop", "contact"] as const;
export type NextKey = (typeof ORDER)[number];
const NEXT_LABEL = "Next";

export default function NextPage({ current, locale, nav }: { current: NextKey; locale: string; nav: Record<string, string> }) {
  const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
  const href = locale === DEFAULT_LOCALE ? `/${next}` : `/${locale}/${next}`;
  return (
    <RevealSection className="next-page-wrap">
      <Link href={href} className="next-page" aria-label={`${NEXT_LABEL}: ${nav[next]}`}>
        <span className="next-page-label">{NEXT_LABEL}</span>
        <span className="next-page-row">
          <span className="next-page-name font-[family-name:var(--font-cormorant)]">{nav[next]}</span>
          <svg className="next-page-arrow" viewBox="0 0 48 12" width="48" height="12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M0 6h46M41 1l5 5-5 5" /></svg>
        </span>
        <span className="next-page-line" aria-hidden="true" />
      </Link>
    </RevealSection>
  );
}
