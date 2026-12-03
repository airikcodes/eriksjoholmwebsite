import type { ReactNode } from "react";
import Link from "next/link";
import RevealSection from "@/components/RevealSection";

// Home sections after the concierge: the Book band. The three-evenings block was removed 2026-12-03
// (the show cards under the concierge replace it).

export default function ToldAndSung({ listen }: { listen?: ReactNode }) {
  return (
    <div className="ts-wrap">
      {/* Section 2: the song concierge comes first, straight after the hero (Erik, 2026-12-03) */}
      {listen}

      {/* 3 · Book */}
      <section id="book" aria-labelledby="ts-book-heading" className="ts-section ts-book">
        <div className="ts-inner ts-book-inner">
          <RevealSection>
            <h2 id="ts-book-heading" className="ts-h2 font-[family-name:var(--font-cormorant)] font-light">
              Book an evening.
            </h2>
            <Link href="/contact" className="ts-btn ts-btn--solid">Send an enquiry</Link>
          </RevealSection>
          <RevealSection>
            <p className="body-copy ts-lede">
              Festivals, theatres, schools, associations, company events and living rooms.
            </p>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
