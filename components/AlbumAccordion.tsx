"use client";

import { useState, useId } from "react";
import Link from "next/link";

// Album/single covers below the "All songs and albums" button. Closed: a centred row of recent covers.
// Open: the full grid, grouped like the /works page (data comes from lib/library.ts, nothing is duplicated).

export type AccEntry = { id: string; title: string; meta?: string; cover: string; href: string };
export type AccGroup = { key: string; label: string; entries: AccEntry[] };

function Cover({ e, size }: { e: AccEntry; size: "sm" | "lg" }) {
  return (
    <Link href={e.href} className={`acc-item acc-item--${size}`} title={e.title}>
      <img src={e.cover} alt="" width={size === "sm" ? 72 : 112} height={size === "sm" ? 72 : 112} loading="lazy" className="acc-cover" />
      {size === "lg" && (
        <span className="acc-title">{e.title}{e.meta ? <span className="acc-meta">{e.meta}</span> : null}</span>
      )}
      {size === "sm" && <span className="sr-only">{e.title}</span>}
    </Link>
  );
}

export default function AlbumAccordion({ label, recent, groups }: { label: string; recent: AccEntry[]; groups: AccGroup[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panelId = `${id}-panel`;
  return (
    <div className="acc" data-open={open ? "true" : "false"}>
      <div className="acc-region acc-region--preview" aria-hidden={open} {...(open ? { inert: true } : {})}>
        <div className="acc-inner">
          <div className="acc-row">{recent.map((e) => <Cover key={e.id} e={e} size="sm" />)}</div>
        </div>
      </div>
      <div id={panelId} className="acc-region acc-region--full" role="region" aria-label={label} aria-hidden={!open} {...(!open ? { inert: true } : {})}>
        <div className="acc-inner">
          {groups.map((g) => (
            <section key={g.key} className="acc-group" aria-label={g.label}>
              <h3 className="acc-group-h font-[family-name:var(--font-cormorant)] font-light">{g.label}</h3>
              <div className="acc-grid">{g.entries.map((e) => <Cover key={e.id} e={e} size="lg" />)}</div>
            </section>
          ))}
        </div>
      </div>
      <button type="button" className="acc-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
        <span>{label}</span>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="acc-chev"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
