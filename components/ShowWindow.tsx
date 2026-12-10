"use client";

import Image from "next/image";
import Link from "next/link";
import { SHOW_BYLINES } from "@/data/showBylines";
import { useUI } from "@/components/UIProvider";
import { ListView, TimelineView, ViewPill, VIEW_CSS, type View, type VEntry } from "./AlbumAccordion";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

// The three shows Erik focuses on, as cards at the top of the Book section.
// Clicking a card preselects that show in the enquiry form and scrolls to it (no page navigation).
// The shows, in order: the first three are the ones on the shelf, the rest sit behind "All live performances".
// Card images fill the whole card (object-fit: cover) with a per-show focal point (pos) so faces stay in frame; no tints.
// Exception: Lucky Coin keeps object-fit: contain because its photo has a baked-in credit line that must stay visible.
// The title and byline are live text on a bottom gradient. Byline: data/showBylines.ts (main teller first).
const shows = [
  { id: "glenn", year: "2022", title: "GLENN", src: "/images/stories/glenn/card-bw.jpg", w: 2000, h: 1333, pos: "48% 40%" },              // GLENN promo photo in black and white
  { id: "donkey", year: "2021", title: "The Donkey's Jaw", src: "/images/stories/donkey/cover.jpg", w: 2000, h: 1414, pos: "46% 30%" },
  { id: "freedombird", year: "2026", title: "Freedombird", src: "/images/stories/freedombird/performance.jpg", w: 1340, h: 2000, pos: "50% 50%" },  // Kathleen Rappolt (top) and Erik (below), DAI Heidelberg 10 Oct 2026, natural colour
  { id: "fox", year: "2024", title: "Fox Fire", src: "/images/stories/fox/cover.jpg", w: 1500, h: 2000, pos: "50% 15%" },
  { id: "myths", year: "2024", title: "Myths Unplugged", src: "/images/stories/myths/cover.jpg", w: 1500, h: 2000, pos: "50% 15%" },
  { id: "whistler", year: "2022", title: "The Whistler of Dreams", src: "/images/stories/whistler/dunes-portrait.jpg", w: 1331, h: 2000, pos: "50% 50%" },
  { id: "onlyyou", year: "2021", title: "Only You", src: "/images/stories/onlyyou/cover.jpg", w: 1500, h: 2000, pos: "50% 70%" },
  { id: "luck", year: "2024", title: "By The Touch Of A Lucky Coin", src: "/images/stories/luck/cover-card.jpg", w: 1000, h: 1208, pos: "80% 50%" },   // photo has a baked-in credit line: shown whole so it stays visible
] as const;
// Made but never sold or pushed: not bookable, not in the booking sheet or search. Shown only where the list links to show pages (the Stories page), marked "not an active show".
const INACTIVE = { id: "silaba", year: "2020–21", title: "Silaba", src: "/images/stories/silaba/oerol-card.jpg", w: 1400, h: 2100, pos: "50% 50%" }   // Oerol 2021 group shot, all three performers (Photo: Nichon Glerum) as const;
// Fixed card shape (the old cover size, 800x1192) on a dark ground; each photo fills it, cropped around its focal point.
// container-type lets the title size itself from the card width (cqw), so every title stays on one line.
const CARD: React.CSSProperties = { aspectRatio: "800 / 1192", background: "#16130f", containerType: "inline-size" };
/* ambient fill for the one card whose photo must stay whole (baked-in credit): dimmed blurred copy of the same photo */ const BLUR_FILL: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.5) saturate(1.1)", transform: "scale(1.25)", zIndex: 0 }; const cardImg = (s: { pos: string; fit?: string; w: number; h: number }): React.CSSProperties => ({ width: "100%", height: "100%", objectFit: (s.fit as "contain" | undefined) ?? "cover", objectPosition: s.pos, ...(s.fit ? { position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", height: "auto", aspectRatio: `${s.w} / ${s.h}`, zIndex: 1, WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 22%)", maskImage: "linear-gradient(to bottom, transparent 0, #000 22%)" } : {}) });
// One line each: the title shrinks only as far as its length needs (0.48em per character is a safe average for Cormorant); padding is 2.2rem.
const titleStyle = (t: string): React.CSSProperties => ({ whiteSpace: "nowrap", fontSize: `min(clamp(1.25rem, 2.1vw, 1.7rem), calc((100cqw - 2.2rem) / ${(t.length * 0.48).toFixed(2)}))` });
const BYLINE_STYLE: React.CSSProperties = { whiteSpace: "nowrap" };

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

export type ShowTexts = { glenn: string; fox: string; myths: string; donkey: string; whistler: string; onlyyou: string; freedombird: string; luck: string; silaba?: string };

export default function ShowWindow({ texts, allLabel, lessLabel, order = null, status = null, pickHref, startOpen = false, showHrefs }: { texts: ShowTexts; allLabel: string; lessLabel: string; pickHref?: string; startOpen?: boolean; showHrefs?: Record<string, string>; order?: readonly string[] | null; status?: ReactNode }) {
  const ui = useUI().stories;
  const photoWord = useUI().photoCredit;
  const list: ReadonlyArray<(typeof shows)[number] | typeof INACTIVE> = order ? order.map((id) => shows.find((x) => x.id === id)).filter((x): x is (typeof shows)[number] => !!x) : [...shows, ...(showHrefs?.[INACTIVE.id] ? [INACTIVE] : [])];
  const orderKey = list.map((x) => x.id).join(",");
  // Collapsed: the first three shows (one row), cut crisply; the toggle sits 2rem below. Phones (carousel) simply hide the rest.
  const SHOWN = 3;
  const [view, setView] = useState<View>("spectrum");
  const [rootIn, setRootIn] = useState(false);
  useEffect(() => { const el = asideRef.current; if (!el) return; const io = new IntersectionObserver(([e]) => setRootIn(e.isIntersecting), { threshold: 0 }); io.observe(el); return () => io.disconnect(); }, []);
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
    <aside className="conc-window" aria-label={ui.windowLabel} data-open={open ? "true" : "false"} ref={asideRef}>
      {status}
      <style>{VIEW_CSS}</style>
      {view !== "spectrum" ? (() => {
        const entries: VEntry[] = list.map((x) => ({ id: x.id, title: x.title, cover: x.src, href: showHrefs?.[x.id] ?? "", kind: SHOW_BYLINES[x.id] ?? "Erik Sjøholm", year: x.year }));
        entries.sort((a, b) => Number(b.year.slice(0, 4)) - Number(a.year.slice(0, 4)));   // newest first (stable: card order within a year)
        const sel = (e: VEntry) => pick(e.title);
        return view === "list" ? <ListView entries={entries} onSelect={sel} /> : <TimelineView entries={entries} onSelect={sel} />;
      })() : null}
      <div style={view !== "spectrum" ? { display: "none" } : undefined}>
      <div id={panelId} className="sw-clip" style={open ? (full ? { height: full } : undefined) : (pv !== null ? { height: pv } : undefined)}>
      <div className="sw-inner" ref={innerRef}>
      <div className="conc-fan">
        {list.map((s) => (
          <article key={s.id} className="conc-show" aria-label={s.title}>
            {showHrefs?.[s.id] ? (
              <Link href={showHrefs[s.id]} className={`conc-cover conc-cover--${s.id}`} aria-label={s.title} title={s.title} style={CARD}>
                {s.id === INACTIVE.id && <span aria-hidden="true" style={{ position: "absolute", top: "0.6rem", right: "0.7rem", zIndex: 2, fontSize: "0.75rem", letterSpacing: "0.04em", color: "rgba(255,255,255,0.92)", textShadow: "0 1px 3px rgba(0,0,0,0.75)" }}>{photoWord}: Nichon Glerum</span>}{s.id === "luck" && <span aria-hidden="true" style={{ position: "absolute", top: "0.6rem", right: "0.7rem", zIndex: 2, fontSize: "0.75rem", letterSpacing: "0.04em", color: "rgba(255,255,255,0.92)", textShadow: "0 1px 3px rgba(0,0,0,0.75)" }}>{photoWord}: Alex Lipp</span>}
                <Image src={s.src} alt="" width={s.w} height={s.h} sizes="(min-width: 1240px) 380px, (min-width: 901px) 30vw, (min-width: 641px) 45vw, 62vw" style={cardImg(s)} />
                <span className="conc-ov" aria-hidden="true"><strong style={titleStyle(s.title)}>{s.title}</strong><em style={BYLINE_STYLE}>{SHOW_BYLINES[s.id] ?? "Erik Sj\u00f8holm"}</em>{s.id === INACTIVE.id && <span style={{ display: "block", marginTop: "0.35em", fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#C8922A", whiteSpace: "nowrap" }}>{ui.notActive}</span>}</span>
              </Link>
            ) : (
            <button type="button" onClick={() => pick(s.title)} className={`conc-cover conc-cover--${s.id}`} aria-label={s.title} title={s.title} style={CARD}>
              {s.id === "luck" && <span aria-hidden="true" style={{ position: "absolute", top: "0.6rem", right: "0.7rem", zIndex: 2, fontSize: "0.75rem", letterSpacing: "0.04em", color: "rgba(255,255,255,0.92)", textShadow: "0 1px 3px rgba(0,0,0,0.75)" }}>{photoWord}: Alex Lipp</span>}
              <Image src={s.src} alt="" width={s.w} height={s.h} sizes="(min-width: 1240px) 380px, (min-width: 901px) 30vw, (min-width: 641px) 45vw, 62vw" style={cardImg(s)} />
              <span className="conc-ov" aria-hidden="true"><strong style={titleStyle(s.title)}>{s.title}</strong><em style={BYLINE_STYLE}>{SHOW_BYLINES[s.id] ?? "Erik Sj\u00f8holm"}</em>{s.id === INACTIVE.id && <span style={{ display: "block", marginTop: "0.35em", fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#C8922A", whiteSpace: "nowrap" }}>{ui.notActive}</span>}</span>
            </button>
            )}
            <p className="conc-tag">{s.id === INACTIVE.id ? texts.silaba : texts[s.id as keyof ShowTexts]}</p>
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
      </div>
      <ViewPill view={view} setView={setView} show={rootIn} />
    </aside>
  );
}
