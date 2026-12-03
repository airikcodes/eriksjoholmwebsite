"use client";

import Image from "next/image";

// The three shows Erik focuses on, as cards at the top of the Book section.
// Covers: Svenska kulturfonden application (Myths Unplugged, Fox Fire) plus a GLENN cover in the same style.
// Clicking a card preselects that show in the enquiry form and scrolls to it (no page navigation).
// The six shows, in order. Art: duotone crops (no text baked in), title and name are live text on the card.
const shows = [
  { id: "donkey", title: "The Donkey's Jaw", src: "/images/shows/show-donkey-duo.jpg" },
  { id: "whistler", title: "The Whistler of Dreams", src: "/images/shows/show-whistler-photo.jpg" },
  { id: "onlyyou", title: "Only You", src: "/images/shows/show-onlyyou.jpg" },
  { id: "freedombird", title: "Freedombird", src: "/images/shows/show-freedombird.jpg" },
  { id: "luck", title: "A Touch of Luck", src: "/images/shows/show-luck.jpg" },
  { id: "glenn", title: "GLENN", src: "/images/shows/show-glenn-art.jpg" },
] as const;

// Earlier three-show line-up (baked covers still in /images/shows): kept so it can be restored.
export const LEGACY_SHOWS = [
  { id: "myths", title: "Myths Unplugged", src: "/images/shows/show-myths.jpg" },
  { id: "fox", title: "Fox Fire", src: "/images/shows/show-fox.jpg" },
  { id: "glenn", title: "GLENN", src: "/images/shows/show-glenn.jpg" },
];

export const BOOK_PICK_EVENT = "book:pick";

export type ShowTexts = { donkey: string; whistler: string; onlyyou: string; freedombird: string; luck: string; glenn: string };

export default function ShowWindow({ texts, quote }: { texts: ShowTexts; quote?: { quote: string; name: string; place: string } }) {
  function pick(title: string) {
    window.dispatchEvent(new CustomEvent(BOOK_PICK_EVENT, { detail: title }));
    const form = document.getElementById("bk-form");
    form?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => document.getElementById("bk-piece")?.focus({ preventScroll: true }), 450);
  }

  return (
    <aside className="conc-window" aria-label="Storytelling shows">
      <div className="conc-fan">
        {shows.map((s) => (
          <article key={s.id} className="conc-show" aria-label={s.title}>
            <button type="button" onClick={() => pick(s.title)} className={`conc-cover conc-cover--${s.id}`} aria-label={s.title} title={s.title}>
              <Image src={s.src} alt="" width={800} height={1192} sizes="(min-width: 1240px) 380px, (min-width: 901px) 30vw, (min-width: 641px) 45vw, 62vw" />
              <span className="conc-ov" aria-hidden="true"><strong>{s.title}</strong><em>Erik Sjöholm</em></span>
            </button>
            <p className="conc-tag">{texts[s.id]}</p>
            {s.id === "glenn" && quote ? (
              <figure className="conc-quote">
                <blockquote>&ldquo;{quote.quote}&rdquo;</blockquote>
                <figcaption>{quote.name}, {quote.place}</figcaption>
              </figure>
            ) : null}
          </article>
        ))}
      </div>
    </aside>
  );
}
