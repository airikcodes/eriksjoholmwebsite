"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CONCERT_CONCEPTS, CONCERT_FORMATS, CONFIG_EXTRA_CONCEPTS, CONFIG_FEELS, CONFIG_GUESTS, CONFIG_OCCASIONS, suggestLineup,
  type ConfigFeel, type ConfigGuests,
} from "@/data/concertFormats";

/* Concert filter + live results (reusable: props are locale + the dictionary block ui.concerts; not wired into the landing page).
   One filter bar, three rows of toggle chips visible at once, everything optional:
   Occasion (multi-select; none = all), Guests and Feel (single-select, tap again to clear).
   Results = the concept posters, live-filtered. Guests / Feel never hide a poster; they update each visible poster's suggested lineup,
   duration and feel line (suggestLineup() in data/concertFormats.ts). "Change lineup" chips on each card override the suggestion.
   The Book button goes to /<locale>?concept=&format=&guests=&feel=#book-concert (read by components/BookingConversation.tsx).
   Occasions without a photo (company, other, ...) get the typographic fallback. Strings: dictionaries ui.concerts (DRAFT for Erik). */

export type ConfiguratorUi = {
  configHeading: string; filterOccasion: string; filterGuests: string; filterFeel: string; clearFilters: string; resultCount: string; suggested: string;
  setLine: string; changeLineup: string; bookConcert: string;
  occasions: Record<string, string>; guests: Record<string, string>; feel: Record<string, string>;
  duration: Record<string, string>; feelLine: Record<string, string>;
  concepts: Record<string, { name: string; text: string; alt?: string }>;
};

const ALL = [...CONCERT_CONCEPTS, ...CONFIG_EXTRA_CONCEPTS];
const ORDER = CONFIG_OCCASIONS.map((id) => ALL.find((c) => c.id === id)!).filter(Boolean);
const shortName = (n: string) => n.replace(/^Erik Sjøholm\s+/, "");

const CSS = `
.cf-bar { border: 1px solid rgba(var(--fg-rgb),0.12); border-radius: 6px; padding: clamp(1rem, 3vw, 1.75rem); background: rgba(var(--fg-rgb),0.03); display: grid; gap: 1.1rem; }
.cf-row { display: grid; grid-template-columns: 6.5rem minmax(0, 1fr); gap: 0.5rem 1rem; align-items: start; }
.cf-lab { font-family: var(--font-inter); font-size: 0.75rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-ink-body); padding-top: 0.8rem; }
.cf-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; border: 0; margin: 0; padding: 0; min-width: 0; }
.cf-chip { min-height: 2.75rem; padding: 0.5rem 1.1rem; cursor: pointer; border: 1px solid rgba(var(--fg-rgb),0.25); border-radius: 999px; background: transparent; color: var(--color-ink-primary); font-family: var(--font-inter); font-size: 0.9rem; line-height: 1.3; text-align: left; transition: background-color 180ms, border-color 180ms, color 180ms; }
.cf-chip:hover { border-color: var(--accent-ink); }
.cf-chip[aria-pressed="true"] { border-color: var(--accent-ink); color: var(--accent-ink); background: rgba(var(--fg-rgb),0.06); }
.cf-chip:focus-visible, .cf-link:focus-visible, .cf-sm:focus-visible { outline: none; box-shadow: 0 0 0 2px #E8B54D; }
.cf-meta { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 2.75rem; margin-top: 1.25rem; }
.cf-count { font-family: var(--font-inter); font-size: 0.85rem; color: var(--color-ink-body); }
.cf-link { background: none; border: 0; padding: 0.6rem 0.25rem; min-height: 2.75rem; cursor: pointer; font-family: var(--font-inter); font-size: 0.85rem; color: var(--color-ink-body); text-decoration: underline; text-underline-offset: 3px; }
.cf-link:hover { color: var(--accent-ink); }
.cf-link[hidden] { display: block; visibility: hidden; }
.cf-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3rem 1.75rem; margin-top: 0.75rem; }
.cf-card { display: flex; flex-direction: column; min-width: 0; animation: cf-in 260ms ease-out both; }
@keyframes cf-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.cf-img { position: relative; overflow: hidden; border-radius: 3px; aspect-ratio: 4 / 5; background: #16130f; box-shadow: 0 14px 34px rgba(0,0,0,0.4); }
.cf-img img { display: block; width: 100%; height: 100%; object-fit: cover; }
.cf-fb { display: flex; align-items: center; justify-content: center; padding: 1.5rem; text-align: center; background: radial-gradient(ellipse at 50% 35%, #2a2318 0%, #16130f 70%); color: #f3ead8; font-family: var(--font-cormorant); font-weight: 300; font-size: clamp(1.8rem, 3.4vw, 2.6rem); line-height: 1.1; }
.cf-title { font-family: var(--font-cormorant); font-weight: 400; font-size: clamp(1.5rem, 2.8vw, 1.9rem); line-height: 1.15; color: var(--color-ink-primary); margin-top: 1.1rem; }
.cf-txt { font-family: var(--font-inter); font-size: 0.95rem; line-height: 1.75; color: var(--color-ink-body); margin-top: 0.5rem; max-width: 46ch; }
.cf-sug { font-family: var(--font-inter); font-size: 0.9rem; line-height: 1.6; color: var(--accent-ink); margin-top: 0.75rem; }
.cf-sublab { font-family: var(--font-inter); font-size: 0.75rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-ink-body); margin-top: 0.9rem; }
.cf-sms { display: flex; flex-wrap: wrap; gap: 0.4rem; border: 0; margin: 0.4rem 0 0; padding: 0; }
.cf-sm { min-height: 2.75rem; padding: 0.35rem 0.95rem; cursor: pointer; border: 1px solid rgba(var(--fg-rgb),0.25); border-radius: 999px; background: transparent; color: var(--color-ink-primary); font-family: var(--font-inter); font-size: 0.85rem; }
.cf-sm[aria-pressed="true"] { border-color: var(--accent-ink); color: var(--accent-ink); background: rgba(var(--fg-rgb),0.06); }
.cf-btn { align-self: flex-start; margin-top: 1.1rem; min-height: 3rem; display: inline-block; font-family: var(--font-inter); font-size: 0.75rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--accent-ink); border: 1px solid var(--accent-ink); padding: 0.95rem 1.6rem; transition: background-color 200ms, color 200ms; }
.cf-btn:hover, .cf-btn:focus-visible { background: var(--accent-ink); color: var(--page-solid); outline: none; }
@media (max-width: 900px) { .cf-grid { gap: 2.5rem 1.1rem; } }
@media (max-width: 640px) {
  .cf-row { grid-template-columns: 1fr; }
  .cf-lab { padding-top: 0; }
  .cf-grid { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 1.1rem; margin-left: -1.5rem; margin-right: -1.5rem; padding: 0 1.5rem 1.25rem; scrollbar-width: none; }
  .cf-grid::-webkit-scrollbar { display: none; }
  .cf-card { flex: 0 0 78%; scroll-snap-align: start; }
}
@media (prefers-reduced-motion: reduce) { .cf-card { animation: none; } .cf-chip, .cf-btn { transition: none; } }
`;

export default function ConcertConfigurator({ locale, ui }: { locale: string; ui: ConfiguratorUi }) {
  const [occ, setOcc] = useState<string[]>([]);
  const [guests, setGuests] = useState<ConfigGuests | null>(null);
  const [feel, setFeel] = useState<ConfigFeel | null>(null);
  const [over, setOver] = useState<Record<string, string>>({});   // per-card "Change lineup" choice

  const active = occ.length > 0 || guests !== null || feel !== null;
  const shown = occ.length ? ORDER.filter((c) => occ.includes(c.id)) : ORDER;
  const toggleOcc = (id: string) => setOcc((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const clear = () => { setOcc([]); setGuests(null); setFeel(null); setOver({}); };
  const count = ui.resultCount.replace("{n}", String(shown.length)).replace("{total}", String(ORDER.length));

  return (
    <section aria-labelledby="cf-h">
      <style>{CSS}</style>
      <h2 id="cf-h" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>{ui.configHeading}</h2>

      <div className="cf-bar">
        <div className="cf-row">
          <span className="cf-lab" id="cf-l-occ">{ui.filterOccasion}</span>
          <div className="cf-chips" role="group" aria-labelledby="cf-l-occ">
            {CONFIG_OCCASIONS.map((id) => <button key={id} type="button" className="cf-chip" aria-pressed={occ.includes(id)} onClick={() => toggleOcc(id)}>{ui.occasions[id]}</button>)}
          </div>
        </div>
        <div className="cf-row">
          <span className="cf-lab" id="cf-l-g">{ui.filterGuests}</span>
          <div className="cf-chips" role="group" aria-labelledby="cf-l-g">
            {CONFIG_GUESTS.map((id) => <button key={id} type="button" className="cf-chip" aria-pressed={guests === id} onClick={() => setGuests(guests === id ? null : id)}>{ui.guests[id]}</button>)}
          </div>
        </div>
        <div className="cf-row">
          <span className="cf-lab" id="cf-l-f">{ui.filterFeel}</span>
          <div className="cf-chips" role="group" aria-labelledby="cf-l-f">
            {CONFIG_FEELS.map((id) => <button key={id} type="button" className="cf-chip" aria-pressed={feel === id} onClick={() => setFeel(feel === id ? null : id)}>{ui.feel[id]}</button>)}
          </div>
        </div>
      </div>

      <div className="cf-meta">
        <span className="cf-count" role="status" aria-live="polite">{count}</span>
        <button type="button" className="cf-link" hidden={!active} onClick={clear}>{ui.clearFilters}</button>
      </div>

      <div className="cf-grid">
        {shown.map((c) => {
          const txt = ui.concepts[c.id];
          if (!txt) return null;
          const suggested = guests || feel ? suggestLineup(guests ?? "mid", feel ?? "quiet", c.works) : null;
          const chosen = over[c.id] ?? suggested;
          const fmt = CONCERT_FORMATS.find((f) => f.id === chosen);
          const line = fmt && (guests || feel || over[c.id])
            ? [shortName(fmt.name), guests ? ui.duration[guests] : "", feel ? ui.feelLine[feel] : ""].filter(Boolean).join(" · ")
            : "";
          const qs = [`concept=${c.id}`, fmt ? `format=${fmt.id}` : "", guests ? `guests=${guests}` : "", feel ? `feel=${feel}` : ""].filter(Boolean).join("&");
          return (
            <article key={c.id} className="cf-card" aria-label={txt.name}>
              {c.photo ? (
                <div className="cf-img"><Image src={c.photo.src} alt={txt.alt ?? c.photo.alt} width={c.photo.w} height={c.photo.h} sizes="(min-width: 901px) 340px, (min-width: 641px) 30vw, 78vw" style={{ objectPosition: c.photo.pos }} /></div>
              ) : (
                <div className="cf-img cf-fb" aria-hidden="true">{txt.name}</div>   /* NEEDS PHOTO */
              )}
              <h3 className="cf-title">{txt.name}</h3>
              <p className="cf-txt">{txt.text}</p>
              {c.songs && c.songs.length > 0 && <p className="cf-txt">{c.songs.join(" \u00b7 ")}</p>}
              {line && <p className="cf-sug"><span style={{ opacity: 0.85 }}>{ui.suggested}: </span>{line}</p>}
              <p className="cf-sublab" id={`cf-lu-${c.id}`}>{ui.changeLineup}</p>
              <div className="cf-sms" role="group" aria-labelledby={`cf-lu-${c.id}`}>
                {CONCERT_FORMATS.filter((f) => c.works.includes(f.id)).map((f) => (
                  <button key={f.id} type="button" className="cf-sm" aria-pressed={chosen === f.id} onClick={() => setOver((o) => ({ ...o, [c.id]: f.id }))}>{shortName(f.name)}</button>
                ))}
              </div>
              <Link className="cf-btn" href={`/${locale}?${qs}#book-concert`}>{ui.bookConcert}</Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
