"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";

// The three shows Erik focuses on, as cards at the top of the Book section.
// Covers: Svenska kulturfonden application (Myths Unplugged, Fox Fire) plus a GLENN cover in the same style.
// Clicking a card preselects that show in the enquiry form and scrolls to it (no page navigation).
// The six shows, in order. Art: duotone crops (no text baked in), title and name are live text on the card.
const shows = [
  { id: "donkey", title: "The Donkey's Jaw", src: "/images/shows/show-donkey.jpg" },
  { id: "whistler", title: "The Whistler of Dreams", src: "/images/shows/show-whistler.jpg" },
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

export default function ShowWindow({ texts, quote, allLabel, lessLabel }: { texts: ShowTexts; quote?: { quote: string; name: string; place: string }; allLabel: string; lessLabel: string }) {
  // Collapsed: the first row in full plus a ~40% peek of the second row under a fade; the toggle sits below. Phones keep the carousel (no collapse).
  const [open, setOpen] = useState(false);
  const [collapsible, setCollapsible] = useState(false);
  const [full, setFull] = useState<number | null>(null);
  const [pv, setPv] = useState<number | null>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const panelId = `${id}-panel`;

  const measure = useCallback(() => {
    const inner = innerRef.current;
    if (!inner) return;
    if (window.matchMedia("(max-width: 640px)").matches) { setCollapsible(false); return; }
    const items = Array.from(inner.querySelectorAll<HTMLElement>(".conc-show"));
    const row1 = items[0]?.getBoundingClientRect().top ?? 0;
    const next = items.find((el) => el.getBoundingClientRect().top > row1 + 4);
    setFull(inner.scrollHeight);
    if (!next) { setCollapsible(false); return; }
    const c = next.querySelector<HTMLElement>(".conc-cover")!.getBoundingClientRect();
    setPv(Math.round(c.top - inner.getBoundingClientRect().top + c.height * 0.4));
    setCollapsible(true);
  }, []);
  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (innerRef.current) ro.observe(innerRef.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [measure]);
  // Cards below the first row are inert while collapsed.
  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    const items = Array.from(inner.querySelectorAll<HTMLElement>(".conc-show"));
    const row1 = items[0]?.getBoundingClientRect().top ?? 0;
    items.forEach((el) => {
      const hidden = collapsible && !open && el.getBoundingClientRect().top > row1 + 4;
      if (hidden) el.setAttribute("inert", ""); else el.removeAttribute("inert");
    });
  }, [collapsible, open, full, pv]);

  function toggle(next: boolean) {
    setOpen(next);
    if (next) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h = Array.from(document.querySelectorAll<HTMLElement>("#shows .conc-window")).find((x) => !x.closest(".water"));
    if (!h) return;
    const top = h.getBoundingClientRect().top;
    if (top > 60) return;   // heading still in view: stay put
    const target = Math.max(0, window.scrollY + top - 120);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(target, reduce ? { immediate: true } : { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  }

  function pick(title: string) {
    window.dispatchEvent(new CustomEvent(BOOK_PICK_EVENT, { detail: title }));
    const form = document.getElementById("bk-form");
    form?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => document.getElementById("bk-piece")?.focus({ preventScroll: true }), 450);
  }

  return (
    <aside className="conc-window" aria-label="Storytelling shows" data-open={open ? "true" : "false"}>
      <div id={panelId} className="sw-wall">
      <div className="sw-clip" style={collapsible ? (open ? (full ? { height: full } : undefined) : (pv ? { height: pv } : undefined)) : undefined}>
      <div className="sw-inner" ref={innerRef}>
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
      </div>
      </div>
      {collapsible && !open && <div className="sw-fade" aria-hidden="true" />}
      </div>
      {collapsible && (
        <div className="sw-toggle-row">
          <button type="button" className="sw-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => toggle(!open)}>
            {open ? lessLabel : allLabel}
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d={open ? "M3 10l5-5 5 5" : "M3 6l5 5 5-5"} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      )}
    </aside>
  );
}
