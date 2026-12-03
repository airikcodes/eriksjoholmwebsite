"use client";

import { useState, useId, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";

// The wall of cover art above the concierge. Collapsed: exactly two full rows (captions included) with a crisp bottom edge,
// and the toggle button 2rem below; a sticky up-chevron pill (and the end button) closes the open wall from anywhere in it.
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

  const ROWS = 2;   // rows shown while collapsed
  const measure = useCallback(() => {
    const inner = innerRef.current;
    if (!inner) return;
    setFull(inner.scrollHeight);
    // Collapsed height: the bottom of the second row (captions included); no partial row, no fade.
    const items = Array.from(inner.querySelectorAll<HTMLElement>("a.acc-item"));
    const ir = inner.getBoundingClientRect();
    const tops = Array.from(new Set(items.map((el) => Math.round(el.getBoundingClientRect().top / 4))));   // 4px buckets = one value per row
    if (tops.length <= ROWS) { setPv(null); return; }
    const limit = tops.sort((x, y) => x - y)[ROWS] * 4 - 2;   // first top that belongs to row 3
    const bottom = Math.max(...items.filter((el) => el.getBoundingClientRect().top < limit).map((el) => el.getBoundingClientRect().bottom));
    setPv(Math.round(bottom - ir.top) + 6);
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
    const innerTop = innerRef.current?.getBoundingClientRect().top ?? 0;
    links.forEach((a) => {
      const hidden = !open && pv !== null && a.getBoundingClientRect().top - innerTop > pv - 8;   // measured against the inner grid, so it is right even mid-animation   // everything below the two shown rows
      if (hidden) a.setAttribute("inert", ""); else a.removeAttribute("inert");
    });
  }, [open, pv]);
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
        <div className="acc-clip" ref={clipRef} style={open ? (full ? { height: full } : undefined) : (pv !== null ? { height: pv } : undefined)}>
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
        {!open && pv !== null && (
          <div className="acc-open-row">
            <button type="button" className="acc-open" aria-expanded={false} aria-controls={panelId} onClick={() => setOpen(true)}>
              <span className="acc-more">
                {allLabel}
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
          </div>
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
