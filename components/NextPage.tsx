import Link from "next/link";
import RevealSection from "@/components/RevealSection";
import { DEFAULT_LOCALE } from "@/lib/locales";
import { CONCERTS_LABEL } from "@/data/concertFormats";

/* "Next" block at the bottom of every inner page: follows the menu order (About, Songs, Concerts, Storytelling, Tour, Notes, Shop, Contact) and the last page loops back to About.
   Whole block is one link; label uses existing nav strings plus the single new word "Next" (English for now, see Claude outputs/translation_todo.md). */
const ORDER = ["about", "songs", "concerts", "stories", "live", "notes", "shop", "contact"] as const;
export type NextKey = (typeof ORDER)[number];
const NEXT_LABEL = "Next";

export default function NextPage({ current, locale, nav }: { current: NextKey; locale: string; nav: Record<string, string> }) {
  const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
  const href = locale === DEFAULT_LOCALE ? `/${next}` : `/${locale}/${next}`;
  return (
    <RevealSection className="next-page-wrap">
      <Link href={href} className="next-page" aria-label={`${NEXT_LABEL}: ${next === "concerts" ? CONCERTS_LABEL : nav[next]}`}>
        <span className="next-page-label">{NEXT_LABEL}</span>
        <span className="next-page-name font-[family-name:var(--font-cormorant)]">{next === "concerts" ? CONCERTS_LABEL : nav[next]}</span>
        <span className="next-page-line" aria-hidden="true" />
      </Link>
    </RevealSection>
  );
}

