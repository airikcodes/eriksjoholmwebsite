"use client";

import Image from "next/image";
import Link from "next/link";
import { SHOW_BYLINES } from "@/data/showBylines";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

// The three shows Erik focuses on, as cards at the top of the Book section.
// Clicking a card preselects that show in the enquiry form and scrolls to it (no page navigation).
// The shows, in order: the first three are the ones on the shelf, the rest sit behind "All live performances".
// Card images: the original photos, shown whole (object-fit: contain, centred on the dark card); no tints and no baked text,
// so the title and byline are always live text. Byline: data/showBylines.ts (main teller first).
const shows = [
  { id: "glenn", title: "GLENN", src: "/images/stories/glenn/card-bw.jpg", w: 2000, h: 1333 },              // GLENN promo photo in black and white
  { id: "donkey", title: "The Donkey's Jaw", src: "/images/stories/donkey/cover.jpg", w: 2000, h: 1414 },
  { id: "freedombird", title: "Freedombird", src: "/images/shows/show-freedombird.jpg", w: 800, h: 1192 },  // the feather artwork
  { id: "fox", title: "Fox Fire", src: "/images/stories/fox/cover.jpg", w: 1500, h: 2000 },
  { id: "myths", title: "Myths Unplugged", src: "/images/stories/myths/cover.jpg", w: 1500, h: 2000 },
  { id: "whistler", title: "The Whistler of Dreams", src: "/images/stories/whistler/dunes-portrait.jpg", w: 1331, h: 2000 },
  { id: "onlyyou", title: "Only You", src: "/images/stories/onlyyou/cover.jpg", w: 1500, h: 2000 },
  { id: "luck", title: "By The Touch Of A Lucky Coin", src: "/images/stories/luck/cover.jpg", w: 2000, h: 1335 },
] as const;
// Fixed card shape (the old cover size, 800x1192) on a dark ground; each photo sits whole and centred inside it.
const CARD: React.CSSProperties = { aspectRatio: "800 / 1192", background: "#16130f" };
const CARD_IMG: React.CSSProperties = { width: "100%", height: "100%", objectFit: "contain", objectPosition: "50% 50%" };

// Facts taken from the captions, used by the Stories chips and search (no invented data).
export const SHOW_TAGS: Record<string, string[]> = {
  english: ["glenn", "donkey", "whistler", "freedombird", "luck"],   // captions: told in English / bilingual German–English / German and English
  families: ["freedombird"],                                          // caption: for children and families
};
const TAG_WORDS: Record<string, string> = { glenn: "english", donkey: "english", whistler: "english", freedombird: "english german children families family kids", luck: "english german" };
const STOP = new Set(["what", "story", "stories", "tonight", "mood", "hey", "with", "that", "this", "from", "have", "want", "some", "about"]);
const flat = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Client-side match of a query against the show titles, captions and caption facts. Returns ids, best first; [] when nothing matches. */
export function matchShows(query: string, texts: ShowTexts): string[] {
  const tokens = flat(query).split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !STOP.has(w));
  if (tokens.length === 0) return [];
  return shows
    .map((s, i) => {
      const hay = flat(`${s.title} ${texts[s.id]} ${TAG_WORDS[s.id] ?? ""}`);
      return { id: s.id, i, score: tokens.filter((w) => hay.includes(w)).length };
    })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .map((m) => m.id);
}
export const ALL_SHOW_IDS: string[] = shows.map((s) => s.id);

export const BOOK_PICK_EVENT = "book:pick";

export type ShowTexts = { glenn: string; fox: string; myths: string; donkey: string; whistler: string; onlyyou: string; freedombird: string; luck: string };

export default function ShowWindow({ texts, quote, allLabel, lessLabel, order = null, status = null, pickHref, startOpen = false, showHrefs }: { texts: ShowTexts; quote?: { quote: string; name: string; place: string }; allLabel: string; lessLabel: string; pickHref?: string; startOpen?: boolean; showHrefs?: Record<string, string>; order?: readonly string[] | null; status?: ReactNode }) {
  const list = order ? order.map((id) => shows.find((x) => x.id === id)).filter((x): x is (typeof shows)[number] => !!x) : [...shows];
  const orderKey = list.map((x) => x.id).join(",");
  // Collapsed: the first three shows (one row), cut crisply; the toggle sits 2rem below. Phones (carousel) simply hide the rest.
  const SHOWN = 3;
  const [open, setOpen] = useState(startOpen);
  const [full, setFull] = useState<number | null>(null);
  const [pv, setPv] = useState<number | null>(null);   // collapsed height; null = no clip (phones)
  const asideRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const panelId = `${id}-panel`;

  const measure = useCallback(() => {
    const inner = innerRef.current;
    if (!inner) return;
    setFull(inner.scrollHeight);
    if (window.matchMedia("(max-width: 640px)").matches) { setPv(null); return; }
    const all = Array.from(inner.querySelectorAll<HTMLElement>(".conc-show"));
    if (all.length <= SHOWN) { setPv(null); return; }   // nothing hidden: no clip
    const cards = all.slice(0, SHOWN);
    const bottom = Math.max(...cards.map((c) => c.getBoundingClientRect().bottom));
    setPv(Math.round(bottom - inner.getBoundingClientRect().top) + 6);
  }, []);
  useEffect(() => { measure(); }, [measure, orderKey]);
  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (innerRef.current) ro.observe(innerRef.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [measure]);
  // Cards beyond the first row are inert while collapsed (phones: display none).
  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;
    Array.from(inner.querySelectorAll<HTMLElement>(".conc-show")).forEach((el, i) => {
      if (!open && i >= SHOWN) el.setAttribute("inert", ""); else el.removeAttribute("inert");
    });
  }, [open, orderKey]);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = asideRef.current?.getBoundingClientRect().top ?? 0;
    if (top > 60) return;   // top of the shows still in view: stay put
    const target = Math.max(0, window.scrollY + top - 120);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(target, reduce ? { immediate: true } : { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  }

  function pick(title: string) {
    if (pickHref) { window.location.assign(pickHref); return; }   // standalone Stories page: go to the request form on the home page
    window.dispatchEvent(new CustomEvent(BOOK_PICK_EVENT, { detail: title }));
    const form = document.getElementById("bk-form");
    form?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => document.getElementById("bk-piece")?.focus({ preventScroll: true }), 450);
  }

  return (
    <aside className="conc-window" aria-label="Storytelling shows" data-open={open ? "true" : "false"} ref={asideRef}>
      {status}
      <div id={panelId} className="sw-clip" style={open ? (full ? { height: full } : undefined) : (pv !== null ? { height: pv } : undefined)}>
      <div className="sw-inner" ref={innerRef}>
      <div className="conc-fan">
        {list.map((s) => (
          <article key={s.id} className="conc-show" aria-label={s.title}>
            {showHrefs?.[s.id] ? (
              <Link href={showHrefs[s.id]} className={`conc-cover conc-cover--${s.id}`} aria-label={s.title} title={s.title} style={CARD}>
                <Image src={s.src} alt="" width={s.w} height={s.h} sizes="(min-width: 1240px) 380px, (min-width: 901px) 30vw, (min-width: 641px) 45vw, 62vw" style={CARD_IMG} />
                <span className="conc-ov" aria-hidden="true"><strong>{s.title}</strong><em>{SHOW_BYLINES[s.id] ?? "Erik Sj\u00f8holm"}</em></span>
              </Link>
            ) : (
            <button type="button" onClick={() => pick(s.title)} className={`conc-cover conc-cover--${s.id}`} aria-label={s.title} title={s.title} style={CARD}>
              <Image src={s.src} alt="" width={s.w} height={s.h} sizes="(min-width: 1240px) 380px, (min-width: 901px) 30vw, (min-width: 641px) 45vw, 62vw" style={CARD_IMG} />
              <span className="conc-ov" aria-hidden="true"><strong>{s.title}</strong><em>{SHOW_BYLINES[s.id] ?? "Erik Sj\u00f8holm"}</em></span>
            </button>
            )}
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
      {list.length > SHOWN && (
      <div className="acc-open-row">
        <button type="button" className="acc-open" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
          <span className="acc-more">
            {open ? lessLabel : allLabel}
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d={open ? "M3 10l5-5 5 5" : "M3 6l5 5 5-5"} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </button>
      </div>
      )}
    </aside>
  );
}
