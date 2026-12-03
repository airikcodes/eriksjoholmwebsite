import RevealSection from "@/components/RevealSection";

// Section 4: reviews. Real audience words only, verbatim, in their original language.
// Source: the storyteller page testimonials (guest words after shows). Add more here only when they are real.
// With no quotes the section is not rendered.

type Quote = { quote: string; name: string; place: string; show?: "glenn" };

const QUOTES: Quote[] = [
  { quote: "Goose bumps from beginning to end. Your openness is such a gift.", name: "Marielle Dúgdam", place: "Amsterdam", show: "glenn" },
  { quote: "It was really impressive. Your voice as well as the show are so beautiful. I'm truly speechless.", name: "Femke", place: "Tüssenland Festival, Zwolle, NL", show: "glenn" },
  { quote: "Your show was the best end of this day. Thank you for your courage and your honesty. Your beautiful songs touched my heart.", name: "Evelyn", place: "Währinge Wohnzimmer, Vienna", show: "glenn" },
];

/** One quote about GLENN, shown under its show card (the standalone Reviews section is parked, see page.tsx). */
export const FEATURED_QUOTE = QUOTES.find((q) => q.name === "Femke")!;

export default function Reviews({ heading, glenn }: { heading: string; glenn: string }) {
  if (QUOTES.length === 0) return null;
  return (
    <>
      <section id="reviews" aria-labelledby="reviews-heading" className="ts-section rv-section">
        <div className="ts-inner">
          <RevealSection>
            <h2 id="reviews-heading" className="ts-h2 font-[family-name:var(--font-cormorant)] font-light rv-h2">{heading}</h2>
          </RevealSection>
          <div className="rv-grid">
            {QUOTES.map((q) => (
              <RevealSection key={q.name}>
                <figure className="rv-fig">
                  <blockquote className="rv-quote font-[family-name:var(--font-cormorant)]">&ldquo;{q.quote}&rdquo;</blockquote>
                  <figcaption className="rv-cap"><span>{q.name}</span>{q.show === "glenn" && <em className="rv-show">{glenn}</em>}{q.place}</figcaption>
                </figure>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
