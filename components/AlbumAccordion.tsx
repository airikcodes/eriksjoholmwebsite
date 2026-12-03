"use client";

import { useState, useId, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";

// The wall of cover art above the concierge. Collapsed: a fixed-height preview (first rows) fading into the page;
// the fade zone at its foot is the (invisible) toggle that opens the whole wall; a sticky up-chevron pill closes it from anywhere in the wall.
// Data comes from lib/library.ts via the page (grouped by year like /works), nothing is duplicated here.

export type AccEntry = { id: string; title: string; meta?: string; cover: string; href: string };
export type AccGroup = { key: string; label: string; entries: AccEntry[] };

export default function AlbumAccordion({ label, allLabel, closeLabel, groups }: { label: string; allLabel: string; closeLabel: string; groups: AccGroup[] }) {
  const [open, setOpen] = useState(false);
  // One continuous grid, newest first; the year rides along as a small muted tail on the credit line.
  const entries = groups.flatMap((g) => g.entries.map((e, i) => ({ ...e, year: /^\d{4}$/.test(g.label) ? g.label : "", firstOfYear: i === 0 })));
  const [full, setFull] = useState<number | null>(null);   // measured height of the whole wall
  const [pv, setPv] = useState<number | null>(null);       // height of the first row (the collapsed preview)
  const [inView, setInView] = useState(false);              // open wall is on screen -> show the sticky close
  const [mounted, setMounted] = useState(false);
  const [endInView, setEndInView] = useState(false);     // the end-of-wall close button is on screen -> hide the floating pill
  const endRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const panelId = `${id}-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const measure = useCallback(() => {
    if (innerRef.current) {
      setFull(innerRef.current.scrollHeight);
      // Collapsed height: the whole first row of the grid plus a peek (about 40%) at the top of the second row.
      const inner = innerRef.current;
      const items = Array.from(inner.querySelectorAll<HTMLElement>("a.acc-item"));
      const ir = inner.getBoundingClientRect();
      const row1 = items[0]?.getBoundingClientRect().top;
      const next = items.find((el) => el.getBoundingClientRect().top > (row1 ?? 0) + 4);
      if (next) {
        const c = next.querySelector<HTMLElement>(".acc-cover")!.getBoundingClientRect();
        setPv(Math.round(c.top - ir.top + c.height * 0.4));
      } else setPv(inner.scrollHeight);
    }
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (innerRef.current) { ro.observe(innerRef.current); }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    return () => ro.disconnect();
  }, [measure]);

  // Covers below the visible preview are inert while collapsed, so Tab skips what you cannot see.
  const syncInert = useCallback(() => {
    const clip = clipRef.current;
    if (!clip) return;
    const links = Array.from(clip.querySelectorAll<HTMLAnchorElement>("a.acc-item"));
    const row1 = links[0]?.getBoundingClientRect().top ?? 0;
    links.forEach((a) => {
      const hidden = !open && a.getBoundingClientRect().top > row1 + 4;   // everything below the first row
      if (hidden) a.setAttribute("inert", ""); else a.removeAttribute("inert");
    });
  }, [open]);
  useEffect(() => {
    syncInert();
    window.addEventListener("resize", syncInert);
    return () => window.removeEventListener("resize", syncInert);
  }, [syncInert, full]);

  // Sticky close is only shown while the open wall is on screen.
  useEffect(() => {
    const el = clipRef.current;
    if (!open || !el) { setInView(false); return; }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [open]);

  useEffect(() => {
    const el = endRef.current;
    if (!open || !el) { setEndInView(false); return; }
    const io = new IntersectionObserver(([e]) => setEndInView(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [open]);

  function close() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h = Array.from(document.querySelectorAll<HTMLElement>(".concierge-heading")).find((x) => !x.closest(".water")) ?? null;
    setOpen(false);
    if (!h) return;
    // The question sits above the wall: only bring it back if it has scrolled out of view.
    const top = h.getBoundingClientRect().top;
    if (top > 60) return;
    const target = Math.max(0, window.scrollY + top - 120);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(target, reduce ? { immediate: true } : { duration: 1.1 });
    else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div className="acc" data-open={open ? "true" : "false"} ref={rootRef}>
      <div id={panelId} className="acc-wall" role="region" aria-label={label}>
        <div className="acc-clip" ref={clipRef} style={open ? (full ? { height: full } : undefined) : (pv ? { height: pv } : undefined)}>
          <div className="acc-inner" ref={innerRef}>
            <div className="acc-grid">
              {entries.map((e) => (
                <Link key={e.id} href={e.href} className="acc-item" data-year={e.year} data-first={e.firstOfYear ? "1" : "0"}>
                  <img src={e.cover} alt="" width={112} height={112} loading="lazy" className="acc-cover" />
                  <span className="acc-title">{e.title}</span>
                  {e.meta ? <span className="acc-meta">{e.meta}</span> : null}
                  {e.year ? <span className="acc-meta acc-yr">{e.year}</span> : null}
                </Link>
              ))}
            </div>
          </div>
        </div>
        {open && (
          <div className="acc-end-row">
            <button type="button" className="acc-end" ref={endRef} aria-expanded={true} aria-controls={panelId} onClick={close}>
              {closeLabel}
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        )}
        {!open && (
          <button type="button" className="acc-fade" aria-label={allLabel} aria-expanded={false} aria-controls={panelId} onClick={() => setOpen(true)}>
            <span className="acc-more">
              {allLabel}
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </button>
        )}
      </div>
      {mounted && open && createPortal(
        <button type="button" className="acc-close" data-show={inView && !endInView ? "true" : "false"} aria-label={closeLabel} aria-expanded={true} aria-controls={panelId} tabIndex={inView && !endInView ? 0 : -1} onClick={close}>
          <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="sr-only">{closeLabel}</span>
        </button>,
        document.body
      )}
    </div>
  );
}
