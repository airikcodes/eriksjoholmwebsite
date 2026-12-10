"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ListView, ViewPill, VIEW_CSS, type View, type VEntry } from "./AlbumAccordion";
import { CARD_TINTS, CONCERT_CONCEPTS, CONCERT_MOMENTS, CONFIG_CONCERT_IDS, CONFIG_MOMENT_IDS } from "@/data/concertFormats";
import { useUI } from "./UIProvider";

/* The "Moments" tab on the landing page: a quiet poster grid, same width and 5-per-row rhythm as the Music grid.
   Only a photo and a name per card (the long texts live on the Concerts page); a card opens its own page (app/[locale]/concerts/[id]) with all the information and the booking link.
   Content = the moments and concerts of components/ConcertConfigurator.tsx (data/concertFormats.ts, names from dictionaries ui.concerts). */

const CSS = `
#listen .mm-grid { width: min(448px, 100%); margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1fr); gap: 3rem; padding: 0.5rem 0 2rem; }
#listen .mm-card { position: relative; display: block; color: inherit; text-decoration: none; transition: transform 280ms ease; }
#listen .mm-card:hover, #listen .mm-card:focus-visible { transform: translateY(-6px); outline: none; }
#listen .mm-poster { position: relative; display: block; aspect-ratio: 5 / 7; overflow: hidden; border-radius: 3px; background: #16130f; box-shadow: 0 10px 26px rgba(0,0,0,.28); transition: box-shadow 280ms ease; }
#listen .mm-card:hover .mm-poster, #listen .mm-card:focus-visible .mm-poster { box-shadow: 0 18px 36px rgba(0,0,0,.4); }
#listen .mm-card:focus-visible .mm-poster { box-shadow: 0 0 0 2px #E8B54D, 0 18px 36px rgba(0,0,0,.4); }
#listen .mm-poster img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
#listen .mm-name { display:block; margin-top:.8rem; text-align:left; font-family: var(--font-inter), 'Helvetica Neue', Arial, sans-serif; font-weight:600; font-size:.92rem; letter-spacing:0; line-height:1.25; text-transform:uppercase; color:#111; }
#listen .mm-card[data-nophoto="1"] .mm-poster { background: radial-gradient(ellipse at 50% 35%, #2a2318 0%, #16130f 72%); }
@media (max-width: 560px) { #listen .mm-grid { gap: 2rem; } }
@media (prefers-reduced-motion: reduce) { #listen .mm-card { transition: none; } }
`;

type Ui = { moments: Record<string, { name: string }>; concepts: Record<string, { name: string }> };

export default function MomentsGrid({ locale }: { locale: string }) {
  const ui = useUI().concerts as unknown as Ui;
  const SHOW_MOMENTS = false;   // test 2026-12-07: the tab shows only the release concerts; set true to bring the ceremonies (baptism, wedding, farewell, milestone) back
  const moments = (SHOW_MOMENTS ? CONFIG_MOMENT_IDS : []).map((id) => CONCERT_MOMENTS.find((m) => m.id === id)).filter(Boolean) as typeof CONCERT_MOMENTS;
  const concerts = CONFIG_CONCERT_IDS.map((id) => CONCERT_CONCEPTS.find((c) => c.id === id)).filter(Boolean) as typeof CONCERT_CONCEPTS;
  const items = [
    ...moments.map((m) => ({ id: m.id, name: ui.moments[m.id]?.name, photo: m.photo, quiet: !!m.quiet })),
    ...concerts.map((c) => ({ id: c.id, name: ui.concepts[c.id]?.name, photo: c.photo, quiet: false })),
  ].filter((x) => x.name);
  const [view, setView] = useState<View>("spectrum");
  const [rootIn, setRootIn] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = rootRef.current; if (!el) return; const io = new IntersectionObserver(([e]) => setRootIn(e.isIntersecting), { threshold: 0 }); io.observe(el); return () => io.disconnect(); }, []);
  const momentIds = new Set(CONFIG_MOMENT_IDS as readonly string[]);
  const entries: VEntry[] = items.map((x) => ({ id: x.id, title: x.name as string, cover: x.photo?.src ?? "", href: `/${locale}/concerts/${x.id}`, kind: momentIds.has(x.id) ? "Moment" : "Concert", year: "" }));
  return (
    <div ref={rootRef}>
      <style>{CSS}</style>
      <style>{VIEW_CSS}</style>
      {view === "list" ? <ListView entries={entries} /> : null}
      <div className="mm-grid" style={view !== "spectrum" ? { display: "none" } : undefined}>
        {items.map((x) => (
          <Link key={x.id} href={`/${locale}/concerts/${x.id}`} className="mm-card" data-nophoto={x.photo ? "0" : "1"} data-quiet={x.quiet ? "1" : "0"} data-tint={x.photo && CARD_TINTS[x.id] ? "1" : "0"} style={x.photo && CARD_TINTS[x.id] ? ({ "--tl": CARD_TINTS[x.id].light, "--td": CARD_TINTS[x.id].dark } as React.CSSProperties) : undefined}>
            <span className="mm-poster">{x.photo ? <img src={x.photo.src} alt={x.photo.alt} loading="lazy" style={{ objectPosition: x.photo.pos }} /> : null}</span>
            <span className="mm-name">{x.name}</span>
          </Link>
        ))}
      </div>
      <ViewPill view={view} setView={setView} show={rootIn} views={["list", "spectrum"]} />
    </div>
  );
}
