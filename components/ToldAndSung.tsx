import FitH2 from "./FitH2";
import type { ReactNode } from "react";
import RevealSection from "@/components/RevealSection";
import BookingForm, { type BookCopy } from "@/components/BookingForm";
import ShowWindow from "@/components/ShowWindow";
import ShowsCta from "@/components/ShowsCta";

// Home sections after the hero: 2 · the concierge (passed in as `listen`), 3 · Book.
// Book mirrors the v4 mock-up (eyebrow, headline, lede, audience chips; enquiry form on the right).

export type BookDict = BookCopy & { showsHeading: string; donkeyText: string; whistlerText: string; onlyYouText: string; freedombirdText: string; luckText: string; glennText: string; showsCta: string; eyebrow: string; heading: string; intro: string; chips: string[] };

export default function ToldAndSung({ listen, reviews, book }: { listen?: ReactNode; reviews?: ReactNode; book: BookDict }) {
  return (
    <div className="ts-wrap">
      {/* Section 2: the song concierge comes first, straight after the hero (Erik, 2026-12-03) */}
      {listen}

      {/* Section 3: Book */}
      {/* Section 3: the three shows (own screen) */}
      <section id="shows" aria-labelledby="shows-heading" className="ts-section ts-shows">
        <div className="ts-inner bk-shows">
          <FitH2 id="shows-heading" className="shows-h2 home-title font-[family-name:var(--font-cormorant)] font-light">{book.showsHeading}</FitH2>
          <ShowWindow texts={{ donkey: book.donkeyText, whistler: book.whistlerText, onlyyou: book.onlyYouText, freedombird: book.freedombirdText, luck: book.luckText, glenn: book.glennText }} />
          <ShowsCta label={book.showsCta} />
        </div>
      </section>
      {/* Section 4: reviews, directly after the shows */}
      {reviews}

      {/* Section 4: Book (own screen). Picking a card above preselects it in the form. */}
      <section id="book" aria-labelledby="ts-book-heading" className="ts-section ts-book">
        <div className="ts-inner ts-book-inner">
          <div>
            <RevealSection>
              <div className="bk-eyebrow">
                <span aria-hidden="true" />
                <p className="eyebrow-label" style={{ color: "var(--accent-ink)" }}>{book.eyebrow}</p>
              </div>
              <h2 id="ts-book-heading" className="ts-h2 ts-h2--sub font-[family-name:var(--font-cormorant)] font-light">
                {book.heading}
              </h2>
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
