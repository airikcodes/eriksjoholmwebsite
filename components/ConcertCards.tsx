"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { CONCERT_FORMATS } from "@/data/concertFormats";
import { useUI } from "@/components/UIProvider";

/* Poster cards for the four concert formats (same card style as Storytelling, components/ShowWindow.tsx).
   A card is the way in: it opens ONE detail panel below the cards (one at a time, closed by default).
   Panel = title, short description, a calm one-row photo gallery (whole photos, same height) and a "Book this format" button
   that goes to the booking sheet preselected for the format: /<locale>#book-concert-<format> (components/BookingConversation.tsx).
   Deep link: /<locale>/concerts#<format> opens that panel. All styling is inline here (globals.css does not hot-reload). */

const CARD: React.CSSProperties = { aspectRatio: "800 / 1192", background: "#16130f", containerType: "inline-size" };
const titleStyle = (t: string): React.CSSProperties => ({ whiteSpace: "nowrap", fontSize: `min(clamp(1.25rem, 2.1vw, 1.7rem), calc((100cqw - 2.2rem) / ${(t.length * 0.48).toFixed(2)}))` });

// Button labels, region label and format descriptions: dictionaries ui.concerts (via useUI)

const CSS = `
.cc-fan { --cc-gap: clamp(1.8rem, 4vw, 2.8rem); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--cc-gap) clamp(1.1rem, 2.5vw, 2rem); align-items: start; width: 100%; }
.cc-fan .conc-cover { position: relative; display: block; width: 100%; padding: 0; border: 0; cursor: pointer; appearance: none; overflow: hidden; border-radius: 3px; color: #fff; text-align: left; box-shadow: 0 14px 34px rgba(0,0,0,0.45); transition: transform 280ms ease, box-shadow 280ms ease; }
.cc-fan .conc-cover:hover, .cc-fan .conc-cover:focus-visible { transform: translateY(-10px); box-shadow: 0 22px 46px rgba(0,0,0,0.55); outline: none; }
.cc-fan .conc-cover:focus-visible, .cc-fan .conc-cover[aria-expanded="true"] { box-shadow: 0 0 0 2px #E8B54D, 0 22px 46px rgba(0,0,0,0.55); }
.cc-fan .conc-tag { max-width: 38ch; margin: 0.75rem auto 0; text-align: center; }
.cc-clip { grid-column: 1 / -1; margin-top: calc(-1 * var(--cc-gap)); display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows 520ms cubic-bezier(.22,.8,.3,1), margin-top 520ms cubic-bezier(.22,.8,.3,1), visibility 0s linear 520ms; }
.cc-clip[data-open="true"] { grid-template-rows: 1fr; margin-top: 0; visibility: visible; transition: grid-template-rows 520ms cubic-bezier(.22,.8,.3,1), margin-top 520ms cubic-bezier(.22,.8,.3,1), visibility 0s; }
.cc-clip > div { overflow: hidden; min-height: 0; }
.cc-panel { position: relative; max-width: none; margin: 0; padding: 2.5rem 0 1rem; }
.cc-x { position: absolute; top: 1.2rem; right: 0; width: 2.75rem; height: 2.75rem; border: 0; background: none; cursor: pointer; color: var(--color-ink-primary); opacity: 0.6; font-size: 1.6rem; line-height: 1; }
.cc-x:hover, .cc-x:focus-visible { opacity: 1; outline: none; }
.cc-x:focus-visible { box-shadow: 0 0 0 2px #E8B54D; border-radius: 50%; }
.cc-gal { position: relative; margin-top: 1.75rem; }
.cc-row { display: flex; gap: 0.9rem; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding: 2px 0; }
.cc-row::-webkit-scrollbar { display: none; }
.cc-row img { flex: 0 0 auto; height: 22rem; width: auto; max-width: none; border-radius: 3px; scroll-snap-align: start; filter: none; }
.cc-nav { position: absolute; top: 50%; transform: translateY(-50%); width: 2.75rem; height: 2.75rem; border-radius: 50%; border: 0; cursor: pointer; background: rgba(20,18,15,0.72); color: #fff; font-size: 1.1rem; display: flex; align-items: center; justify-content: center; }
.cc-nav:hover, .cc-nav:focus-visible { background: rgba(20,18,15,0.92); outline: none; }
.cc-nav:focus-visible { box-shadow: 0 0 0 2px #E8B54D; }
.cc-nav[hidden] { display: none; }
.cc-prev { left: 0.5rem; } .cc-next { right: 0.5rem; }
@media (max-width: 900px) { .cc-fan { grid-template-columns: repeat(2, minmax(0, 1fr)); } .cc-row img { height: 17rem; } }
@media (prefers-reduced-motion: reduce) { .cc-fan .conc-cover, .cc-clip, .cc-clip[data-open="true"] { transition: none; } }
`;

export default function ConcertCards({ locale }: { locale: string }) {
  const ui = useUI().concerts;
  const descOf = (id: string, fallback?: string) => (ui.formats as Record<string, string>)[id] ?? fallback;
  const [open, setOpen] = useState<string | null>(null);
  const [shown, setShown] = useState<string | null>(null);   // content stays while the panel closes
  const [edge, setEdge] = useState({ start: true, end: false });
  const rowRef = useRef<HTMLDivElement>(null);
  const clipRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  const idRef = useRef<string | null>(null);
  const twoRef = useRef(false);   // 2-column grid (<=900px): the panel sits under its own pair of cards, so 4 formats make a clean 2x2
  const [two, setTwo] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const upd = () => { twoRef.current = mq.matches; setTwo(mq.matches); };
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);
  const rowFor = (id: string | null, tw: boolean) => (CONCERT_FORMATS.findIndex((x) => x.id === id) < (tw ? 2 : 3) ? 0 : 1);
  const rowOf = (id: string | null) => rowFor(id, two);

  const scrollToPanel = useCallback(() => {
    window.setTimeout(() => {
      const el = clipRefs.current[rowFor(idRef.current, twoRef.current)];
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const target = Math.max(0, window.scrollY + el.getBoundingClientRect().top - 90);
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
      if (lenis) lenis.scrollTo(target, reduce ? { immediate: true } : { duration: 1.0 });
      else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    }, 80);
  }, []);

  const openFormat = useCallback((id: string, scroll = true) => {
    idRef.current = id; setShown(id); setOpen(id);
    if (scroll) scrollToPanel();
  }, [scrollToPanel]);

  const toggle = (id: string) => { if (open === id) setOpen(null); else openFormat(id); };

  useEffect(() => {
    const apply = () => {
      const id = window.location.hash.replace("#", "");
      if (CONCERT_FORMATS.some((f) => f.id === id)) openFormat(id);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [openFormat]);

  const measure = useCallback(() => {
    const r = rowRef.current;
    if (!r) return;
    setEdge({ start: r.scrollLeft < 4, end: r.scrollLeft + r.clientWidth >= r.scrollWidth - 4 });
  }, []);
  useEffect(() => { const t = window.setTimeout(measure, 120); return () => window.clearTimeout(t); }, [shown, open, measure]);

  const page = (dir: 1 | -1) => rowRef.current?.scrollBy({ left: dir * rowRef.current.clientWidth * 0.8, behavior: "smooth" });

  const f = CONCERT_FORMATS.find((x) => x.id === shown);

  const renderPanel = (row: number) => (
      <div id={`cc-panel-${row}`} ref={(el) => { clipRefs.current[row] = el; }} className="cc-clip" data-open={open && rowOf(shown) === row ? "true" : "false"} role="region" aria-label={f && rowOf(shown) === row ? f.name : ui.regionFallback}>
        <div>
          {f && rowOf(shown) === row && (
            <div className="cc-panel">
              <button type="button" className="cc-x" aria-label={ui.close} onClick={() => setOpen(null)}>&times;</button>
              <h2 className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)", color: "var(--color-ink-primary)", lineHeight: 1.1, paddingRight: "3rem" }}>{f.name}</h2>
              {descOf(f.id, f.description) && (
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "1rem", color: "var(--color-ink-body)", lineHeight: 1.9, maxWidth: "50ch", marginTop: "0.9rem" }}>{descOf(f.id, f.description)}</p>
              )}
              {/* DRAFT for Erik: trio photos pending, so the Trio panel has no gallery (description + book button only) */}
              {f.photos.length > 0 && (
                <div className="cc-gal">
                  <div className="cc-row" ref={rowRef} onScroll={measure} key={f.id}>
                    {f.photos.map((p) => (
                      <Image key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 901px) 400px, 70vw" onLoad={measure} />
                    ))}
                  </div>
                  <button type="button" className="cc-nav cc-prev" aria-label={ui.prevPhotos} hidden={edge.start} onClick={() => page(-1)}>&#8592;</button>
                  <button type="button" className="cc-nav cc-next" aria-label={ui.nextPhotos} hidden={edge.end} onClick={() => page(1)}>&#8594;</button>
                </div>
              )}
              <div style={{ marginTop: "2rem" }}>
                <Link
                  href={`/${locale}/contact#book-concert-${f.id}`}
                  style={{ display: "inline-block", fontFamily: "var(--font-inter)", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--accent-ink)", border: "1px solid var(--accent-ink)", padding: "0.95rem 2rem" }}
                  className="hover:bg-[color:var(--accent-ink)] hover:text-[color:var(--page-solid)] transition-colors duration-200"
                >
                  {ui.bookFormat}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
  );

  return (
    <div className="bk-shows">
      <style>{CSS}</style>
      <div className="cc-fan">
        {CONCERT_FORMATS.map((c, i) => (
          <Fragment key={c.id}>
          <article className="conc-show" aria-label={c.name}>
            <button type="button" className={`conc-cover conc-cover--${c.id}`} style={CARD} aria-expanded={open === c.id} aria-controls={`cc-panel-${i < (two ? 2 : 3) ? 0 : 1}`} title={c.name} onClick={() => toggle(c.id)}>
              {c.cover ? (
                <Image
                  src={c.cover.src}
                  alt=""
                  width={c.cover.w}
                  height={c.cover.h}
                  sizes="(min-width: 1100px) 340px, (min-width: 901px) 30vw, 45vw"
                  style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: c.cover.pos }}
                />
              ) : null /* DRAFT for Erik: trio photos pending (card stays a dark card until Erik supplies pictures) */}
              <span className="conc-ov" aria-hidden="true"><strong style={titleStyle(c.name)}>{c.name}</strong></span>
            </button>
            {descOf(c.id, c.description) && <p className="conc-tag">{descOf(c.id, c.description)}</p>}
          </article>
          {i === (two ? 1 : 2) && renderPanel(0)}
          </Fragment>
        ))}
        {renderPanel(1)}
      </div>
    </div>
  );
}
