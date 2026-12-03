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
  const [full, setFull] = useState<number | null>(null);   // measured height of the whole wall
  const [pv, setPv] = useState<number | null>(null);       // height of the first row (the collapsed preview)
  const [inView, setInView] = useState(false);              // open wall is on screen -> show the sticky close
  const [mounted, setMounted] = useState(false);
  const id = useId();
  const panelId = `${id}-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const measure = useCallback(() => {
    if (innerRef.current) {
      setFull(innerRef.current.scrollHeight);
      // Collapsed height: the whole first row plus a peek (about 40%) at the top of the next row's covers.
      const inner = innerRef.current;
      const g = inner.firstElementChild as HTMLElement | null;
      const cover = inner.children[1]?.querySelector<HTMLElement>(".acc-cover");
      if (cover) {
        const r = cover.getBoundingClientRect(), ir = inner.getBoundingClientRect();
        setPv(Math.round(r.top - ir.top + r.height * 0.4));
      } else if (g) setPv(g.offsetHeight);
    }
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (innerRef.current) { ro.observe(innerRef.current); if (innerRef.current.firstElementChild) ro.observe(innerRef.current.firstElementChild); }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    return () => ro.disconnect();
  }, [measure]);

  // Covers below the visible preview are inert while collapsed, so Tab skips what you cannot see.
  const syncInert = useCallback(() => {
    const clip = clipRef.current;
    if (!clip) return;
    const firstGroup = clip.querySelector(".acc-group");
    clip.querySelectorAll<HTMLAnchorElement>("a.acc-item").forEach((a) => {
      const hidden = !open && a.closest(".acc-group") !== firstGroup;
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

  function close() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h = document.querySelector<HTMLElement>(".concierge-heading");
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
            {groups.map((g) => (
              <section key={g.key} className="acc-group" aria-label={g.label}>
                <h3 className="acc-group-h font-[family-name:var(--font-cormorant)] font-light">{g.label}</h3>
                <div className="acc-grid">
                  {g.entries.map((e) => (
                    <Link key={e.id} href={e.href} className="acc-item">
                      <img src={e.cover} alt="" width={112} height={112} loading="lazy" className="acc-cover" />
                      <span className="acc-title">{e.title}{e.meta ? <span className="acc-meta">{e.meta}</span> : null}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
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
        <button type="button" className="acc-close" data-show={inView ? "true" : "false"} aria-label={closeLabel} aria-expanded={true} aria-controls={panelId} tabIndex={inView ? 0 : -1} onClick={close}>
          <svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="sr-only">{closeLabel}</span>
        </button>,
        document.body
      )}
    </div>
  );
}
