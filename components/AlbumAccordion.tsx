"use client";

import { useState, useId, useRef, useEffect, useCallback } from "react";
import Link from "next/link";

// The wall of cover art above the concierge. Collapsed: a fixed-height preview (first rows) fading into the page;
// the fade zone at its foot is the (invisible) toggle that opens the whole wall; a quiet up-chevron below closes it.
// Data comes from lib/library.ts via the page (grouped by year like /works), nothing is duplicated here.

export type AccEntry = { id: string; title: string; meta?: string; cover: string; href: string };
export type AccGroup = { key: string; label: string; entries: AccEntry[] };

export default function AlbumAccordion({ label, allLabel, closeLabel, groups }: { label: string; allLabel: string; closeLabel: string; groups: AccGroup[] }) {
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState<number | null>(null);   // measured height of the whole wall
  const id = useId();
  const panelId = `${id}-panel`;
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const measure = useCallback(() => {
    if (innerRef.current) setFull(innerRef.current.scrollHeight);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (innerRef.current) ro.observe(innerRef.current);
    return () => ro.disconnect();
  }, [measure]);

  // Covers below the visible preview are inert while collapsed, so Tab skips what you cannot see.
  const syncInert = useCallback(() => {
    const clip = clipRef.current;
    if (!clip) return;
    const limit = clip.clientHeight * 0.6;   // the fade-zone button covers the bottom ~40%
    const top = clip.getBoundingClientRect().top;
    clip.querySelectorAll<HTMLAnchorElement>("a.acc-item").forEach((a) => {
      const hidden = !open && a.getBoundingClientRect().top - top > limit;
      if (hidden) a.setAttribute("inert", ""); else a.removeAttribute("inert");
    });
  }, [open]);
  useEffect(() => {
    syncInert();
    window.addEventListener("resize", syncInert);
    return () => window.removeEventListener("resize", syncInert);
  }, [syncInert, full]);

  // After closing, keep the top of the wall in view.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (open) return;
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const y = root.getBoundingClientRect().top;
    if (y < 80) window.scrollTo({ top: window.scrollY + y - 96, behavior: reduce ? "auto" : "smooth" });
  }, [open]);

  return (
    <div className="acc" data-open={open ? "true" : "false"} ref={rootRef}>
      <div id={panelId} className="acc-wall" role="region" aria-label={label}>
        <div className="acc-clip" ref={clipRef} style={open && full ? { height: full } : undefined}>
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
            <span className="acc-dots" aria-hidden="true"><i /><i /><i /></span>
          </button>
        )}
      </div>
      {open && (
        <button type="button" className="acc-close" aria-label={closeLabel} title={closeLabel} aria-expanded={true} aria-controls={panelId} onClick={() => setOpen(false)}>
          <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      )}
    </div>
  );
}
