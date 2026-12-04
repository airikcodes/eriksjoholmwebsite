import type { ReactNode } from "react";
import RevealSection from "@/components/RevealSection";
import BookingForm, { type BookCopy } from "@/components/BookingForm";
import IceVideo from "@/components/IceVideo"; // kept for the revert below
import LiveCarousel, { type LiveCarouselIntro } from "@/components/LiveCarousel";
import FitH2 from "@/components/FitH2";

// Home sections after the hero: 2 · the concierge (passed in as `listen`), 3 · Book.
// Book mirrors the v4 mock-up (eyebrow, headline, lede, audience chips; enquiry form on the right).

export type BookDict = BookCopy & { showsHeading: string; showsAll: string; showsLess: string; carouselLabel: string; carouselPrev: string; carouselNext: string; carouselDot: string; donkeyText: string; whistlerText: string; onlyYouText: string; freedombirdText: string; luckText: string; glennText: string; eyebrow: string; heading: string; chips: string[] };

export default function ToldAndSung({ listen, book, intro, introPlacement = "top", carouselIntro }: { listen?: ReactNode; book: BookDict; intro?: ReactNode; introPlacement?: "top" | "booking" | "below-carousel" | "in-carousel"; carouselIntro?: LiveCarouselIntro }) {
  return (
    <div className="ts-wrap">
      {/* Mountain ridge: sky cut out, so the hero shows through and the peaks form the edge; its foot fades into the page paper. Decorative. */}
      <div className="ridge" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/ridge/ridge-hd-2560.webp" srcSet="/images/ridge/ridge-hd-1280.webp 1280w, /images/ridge/ridge-hd-2560.webp 2560w" sizes="100vw" width={2560} height={942} alt="" decoding="async" />
      </div>
      {/* Section 2: the song concierge comes first, straight after the hero (Erik, 2026-12-03) */}
      {introPlacement === "top" && intro}
      {listen}
      {/* Section 4: Request. The full-bleed ice-floe band is its head (title + subtitle on the film); #book lands at the band's top. Picking a card above preselects it in the form. */}
      {introPlacement === "booking" && intro}
      <section id="book" aria-labelledby="shows-heading" className="ts-section ts-book ts-book--band">
        {/* Live photo carousel (Erik, 2026-12-04). Revert to the performance-loop video band: replace the next line with <IceVideo /> (IceVideo.tsx and /videos/performance-loop.mp4 are untouched; the .ice-band CSS is still in globals.css). */}
        <LiveCarousel c={{ label: book.carouselLabel, prev: book.carouselPrev, next: book.carouselNext, dot: book.carouselDot }} intro={introPlacement === "in-carousel" ? carouselIntro : undefined} />
        {introPlacement === "below-carousel" && intro}
        <div className="ts-inner ts-book-inner">
          <RevealSection>
            <div className="bk-head">
              <FitH2 id="shows-heading" className="bk-h2 home-title font-[family-name:var(--font-cormorant)] font-light">{book.showsHeading}</FitH2>
              <p className="bk-sub">{book.heading}</p>
            </div>
          </RevealSection>
          <RevealSection>
            <BookingForm c={book} />
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
