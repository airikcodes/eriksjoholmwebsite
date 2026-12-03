"use client";

import Image from "next/image";

// The three shows Erik focuses on, as cards at the top of the Book section.
// Covers: Svenska kulturfonden application (Myths Unplugged, Fox Fire) plus a GLENN cover in the same style.
// Clicking a card preselects that show in the enquiry form and scrolls to it (no page navigation).
const shows = [
  { id: "myths", title: "Myths Unplugged", src: "/images/shows/show-myths.jpg", alt: "Cover: Myths Unplugged, Nordic mythology told and sung" },
  { id: "fox", title: "Fox Fire", src: "/images/shows/show-fox.jpg", alt: "Cover: Fox Fire, Finnish tales told and sung" },
  { id: "glenn", title: "GLENN", src: "/images/shows/show-glenn.jpg", alt: "Cover: GLENN, a storytelling concert" },
];

export const BOOK_PICK_EVENT = "book:pick";

export type ShowTexts = { myths: string; fox: string; glenn: string };

export default function ShowWindow({ texts }: { texts: ShowTexts }) {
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
          <div key={s.id} className="conc-show">
            <button type="button" onClick={() => pick(s.title)} className={`conc-cover conc-cover--${s.id}`} aria-label={s.title} title={s.title}>
              <Image src={s.src} alt={s.alt} width={800} height={1192} sizes="(min-width: 960px) 300px, (min-width: 641px) 30vw, 62vw" />
            </button>
            <p className="conc-tag">{texts[s.id as keyof ShowTexts]}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}
