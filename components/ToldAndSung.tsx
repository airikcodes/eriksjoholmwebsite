import type { ReactNode } from "react";
import RevealSection from "@/components/RevealSection";
import BookingForm, { type BookCopy } from "@/components/BookingForm";
import ShowWindow from "@/components/ShowWindow";

// Home sections after the hero: 2 · the concierge (passed in as `listen`), 3 · Book.
// Book mirrors the v4 mock-up (eyebrow, headline, lede, audience chips; enquiry form on the right).

export type BookDict = BookCopy & { showsHeading: string; showsIntro: string; eyebrow: string; heading: string; intro: string; chips: string[] };

export default function ToldAndSung({ listen, book }: { listen?: ReactNode; book: BookDict }) {
  return (
    <div className="ts-wrap">
      {/* Section 2: the song concierge comes first, straight after the hero (Erik, 2026-12-03) */}
      {listen}

      {/* Section 3: Book */}
      <section id="book" aria-labelledby="ts-shows-heading" className="ts-section ts-book">
        {/* One flowing section: the live shows (heading, intro, three cards), then the booking enquiry. Picking a card preselects it in the form. */}
        <div className="ts-inner bk-shows">
          <ShowWindow />
          <div className="bk-shows-head">
            <RevealSection>
              <h2 id="ts-shows-heading" className="ts-h2 font-[family-name:var(--font-cormorant)] font-light">
                {book.showsHeading}
              </h2>
              <p className="body-copy ts-lede">{book.showsIntro}</p>
            </RevealSection>
          </div>
        </div>
        <div className="ts-inner ts-book-inner">
          <div>
            <RevealSection>
              <div className="bk-eyebrow">
                <span aria-hidden="true" />
                <p className="eyebrow-label" style={{ color: "var(--accent-ink)" }}>{book.eyebrow}</p>
              </div>
              <h3 id="ts-book-heading" className="ts-h2 ts-h2--sub font-[family-name:var(--font-cormorant)] font-light">
                {book.heading}
              </h3>
              <p className="body-copy ts-lede">{book.intro}</p>
              <ul className="bk-who" aria-label={book.eyebrow}>
                {book.chips.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </RevealSection>
          </div>
          <RevealSection>
            <BookingForm c={book} />
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
