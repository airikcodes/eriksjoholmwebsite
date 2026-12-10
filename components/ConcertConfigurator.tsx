"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import ConcertSentenceFilter, { type SentenceGroups, type SentenceValue } from "@/components/ConcertSentenceFilter";
import {
  CONCERT_CONCEPTS, CONCERT_FORMATS, CONCERT_MOMENTS, CONFIG_CONCERT_IDS, CONFIG_FEELS, CONFIG_GUESTS, CONFIG_MOMENT_IDS, suggestLineup,
  type ConfigFeel, type ConfigGuests,
} from "@/data/concertFormats";

/* Moments + concerts with one moment filter (reusable: props are locale + the dictionary block ui.concerts; not wired into the landing page).
   One sentence filter (components/ConcertSentenceFilter.tsx), everything optional, tap a chosen option again to clear:
   "I'm marking [a wedding ceremony] for [around 30 guests], with [a quiet feel]". The occasion slot lists moments (baptism, wedding ceremony, farewell, birthday)
   and concerts (Walkabout, Christmas, ...) under two headings. Choosing one shows only that card; none = everything.
   Order on the page: filter, Moments (portrait cards: need, offer, optional "Songs I might play"), Concerts (full evenings) + the optional afterConcerts block.
   Guests / Feel never hide a card; they add a suggested lineup (suggestLineup() in data/concertFormats.ts). Concert cards keep "Change lineup" chips.
   Farewell is deliberately quiet: no button, no suggestion, no lineup chips, only a "Write to me" text link.
   Links go to /<locale>?concept=&format=&guests=&feel=#book-concert (read by components/BookingConversation.tsx).
   Photo credit line only when the photo has a credit in the data. Strings: dictionaries ui.concerts (DRAFT for Erik). */

export type ConfiguratorUi = {
  configHeading: string; filterOccasion: string; filterGuests: string; filterFeel: string; clearFilters: string; resultCount: string; suggested: string;
  setLine: string; changeLineup: string; bookConcert: string;
  occasions: Record<string, string>; guests: Record<string, string>; feel: Record<string, string>;
  sentence: string; sentenceOcc: Record<string, string>; sentenceGuests: Record<string, string>; sentenceFeel: Record<string, string>;
  anyOcc: string; anyGuests: string; anyFeel: string; fitMany: string; fitOne: string;
  duration: Record<string, string>; feelLine: Record<string, string>;
  concepts: Record<string, { name: string; text: string; alt?: string }>;
  moments: Record<string, { name: string; need: string; offer: string }>;
  momentsHeading: string; concertsHeading: string; concertsIntro: string;
  songsMight: string; writeMoment: string; writeFarewell: string; groupMoment: string; groupConcert: string;
};

const MOMENTS = CONFIG_MOMENT_IDS.map((id) => CONCERT_MOMENTS.find((m) => m.id === id)!).filter(Boolean);
const CONCERTS = CONFIG_CONCERT_IDS.map((id) => CONCERT_CONCEPTS.find((c) => c.id === id)!).filter(Boolean);
const shortName = (n: string) => n.replace(/^Erik Sjøholm\s+/, "");

const CSS = `
.cf-meta { display: flex; align-items: center; gap: 1.25rem; min-height: 2.75rem; margin-top: 1rem; }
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
.cf-sec { margin-top: 3.5rem; }
@media (min-width: 901px) { .cf-grid--4 { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 3rem 1.25rem; } .cf-grid--4 .cf-btn { padding-left: 1.1rem; padding-right: 1.1rem; letter-spacing: 0.18em; } }
.cf-sec-h { font-family: var(--font-cormorant); font-weight: 300; font-size: clamp(1.8rem, 4.4vw, 2.8rem); line-height: 1.1; color: var(--color-ink-primary); }
.cf-sec-p { font-family: var(--font-inter); font-size: 0.95rem; line-height: 1.75; color: var(--color-ink-body); margin-top: 0.6rem; max-width: 48ch; }
.cf-credit { font-family: var(--font-inter); font-size: 0.65rem; letter-spacing: 0.04em; line-height: 1.4; color: var(--color-ink-meta); opacity: 0.8; margin-top: 0.4rem; }
.cf-quiet .cf-img { box-shadow: 0 6px 18px rgba(0,0,0,0.22); filter: saturate(0.85); }
.cf-quiet-link { align-self: flex-start; margin-top: 0.9rem; min-height: 2.75rem; display: inline-flex; align-items: center; font-family: var(--font-inter); font-size: 0.95rem; color: var(--color-ink-body); text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
.cf-quiet-link:hover { color: var(--color-ink-primary); }
.cf-quiet-link:focus-visible { outline: 2px solid #E8B54D; outline-offset: 3px; }
@media (max-width: 900px) { .cf-grid { gap: 2.5rem 1.1rem; } }
@media (max-width: 640px) {
  .cf-grid { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-left: 1.5rem; gap: 1.1rem; margin-left: -1.5rem; margin-right: -1.5rem; padding: 0 1.5rem 1.25rem; scrollbar-width: none; }
  .cf-grid::-webkit-scrollbar { display: none; }
  .cf-card { flex: 0 0 78%; scroll-snap-align: start; }
}
@media (prefers-reduced-motion: reduce) { .cf-card { animation: none; } .cf-btn { transition: none; } }
`;

const GROUPS_ID = { moment: CONFIG_MOMENT_IDS, concert: CONFIG_CONCERT_IDS };

export default function ConcertConfigurator({ locale, ui, afterConcerts }: { locale: string; ui: ConfiguratorUi; afterConcerts?: ReactNode }) {
  const [occ, setOcc] = useState<string | null>(null);
  const [guests, setGuests] = useState<ConfigGuests | null>(null);
  const [feel, setFeel] = useState<ConfigFeel | null>(null);
  const [over, setOver] = useState<Record<string, string>>({});   // per-card "Change lineup" choice (concerts)

  const active = occ !== null || guests !== null || feel !== null;
  const shownMoments = occ ? MOMENTS.filter((m) => m.id === occ) : MOMENTS;
  const shownConcerts = occ ? CONCERTS.filter((c) => c.id === occ) : CONCERTS;
  const total = shownMoments.length + shownConcerts.length;
  const clear = () => { setOcc(null); setGuests(null); setFeel(null); setOver({}); };
  const count = active ? (total === 1 ? ui.fitOne : ui.fitMany.replace("{n}", String(total))) : "";
  const value: SentenceValue = { occasion: occ, guests, feel };
  const onFilter = (v: SentenceValue) => { setOcc(v.occasion); setGuests(v.guests as ConfigGuests | null); setFeel(v.feel as ConfigFeel | null); };
  const groups: SentenceGroups = { occasion: [{ label: ui.groupMoment, ids: GROUPS_ID.moment }, { label: ui.groupConcert, ids: GROUPS_ID.concert }] };
  const href = (concept: string, fmtId?: string | null) =>
    `/${locale}/contact?${[`concept=${concept}`, fmtId ? `format=${fmtId}` : "", guests ? `guests=${guests}` : "", feel ? `feel=${feel}` : ""].filter(Boolean).join("&")}#book-concert`;
  const sizes = "(min-width: 901px) 340px, (min-width: 641px) 30vw, 78vw";

  return (
    <section aria-labelledby="cf-h">
      <style>{CSS}</style>
      <h2 id="cf-h" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>{ui.configHeading}</h2>

      <ConcertSentenceFilter
        value={value}
        onChange={onFilter}
        ui={ui}
        order={{ occasion: [], guests: CONFIG_GUESTS, feel: CONFIG_FEELS }}
        groups={groups}
      />

      <div className="cf-meta">
        <span className="cf-count" role="status" aria-live="polite">{count}</span>
        <button type="button" className="cf-link" hidden={!active} onClick={clear}>{ui.clearFilters}</button>
      </div>

      {shownMoments.length > 0 && (
        <section className="cf-sec" aria-labelledby="cf-moments" style={{ marginTop: "1.5rem" }}>
          <h2 id="cf-moments" className="cf-sec-h">{ui.momentsHeading}</h2>
          <div className="cf-grid cf-grid--4">
            {shownMoments.map((m) => {
              const txt = ui.moments[m.id];
              if (!txt) return null;
              const quiet = !!m.quiet;
              const sug = !quiet && (guests || feel) ? suggestLineup(guests ?? "mid", feel ?? "quiet", m.works) : null;
              const fmt = sug ? CONCERT_FORMATS.find((f) => f.id === sug) : null;
              const line = fmt ? [shortName(fmt.name), guests ? ui.duration[guests] : "", feel ? ui.feelLine[feel] : ""].filter(Boolean).join(" \u00b7 ") : "";
              return (
                <article key={m.id} className={`cf-card${quiet ? " cf-quiet" : ""}`} aria-label={txt.name}>
                  {m.photo ? (
                    <div className="cf-img"><Image src={m.photo.src} alt={m.photo.alt} width={m.photo.w} height={m.photo.h} sizes={sizes} style={{ objectPosition: m.photo.pos }} /></div>
                  ) : (
                    <div className="cf-img cf-fb" aria-hidden="true">{txt.name}</div>
                  )}
                  {m.photo?.credit && <p className="cf-credit">{m.photo.credit}</p>}
                  <h3 className="cf-title">{txt.name}</h3>
                  <p className="cf-txt">{txt.need}</p>
                  <p className="cf-txt" style={{ marginTop: "0.3rem" }}>{txt.offer}</p>
                  {m.songs.length > 0 && <p className="cf-txt">{ui.songsMight.replace("{songs}", m.songs.join(", "))}</p>}
                  {line && <p className="cf-sug"><span style={{ opacity: 0.85 }}>{ui.suggested}: </span>{line}</p>}
                  <span aria-hidden="true" style={{ flex: 1, minHeight: "0.6rem" }} />
                  {quiet ? (
                    <Link className="cf-quiet-link" href={`/${locale}/contact?concept=${m.id}#book-concert`}>{ui.writeFarewell}</Link>
                  ) : (
                    <Link className="cf-btn" href={href(m.id, fmt?.id)}>{ui.writeMoment}</Link>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {shownConcerts.length > 0 && (
        <section className="cf-sec" aria-labelledby="cf-concerts">
          <h2 id="cf-concerts" className="cf-sec-h">{ui.concertsHeading}</h2>
          <p className="cf-sec-p">{ui.concertsIntro}</p>
          <div className="cf-grid">
            {shownConcerts.map((c) => {
              const txt = ui.concepts[c.id];
              if (!txt) return null;
              const suggested = guests || feel ? suggestLineup(guests ?? "mid", feel ?? "quiet", c.works) : null;
              const chosen = over[c.id] ?? suggested;
              const fmt = CONCERT_FORMATS.find((f) => f.id === chosen);
              const line = fmt && (guests || feel || over[c.id])
                ? [shortName(fmt.name), guests ? ui.duration[guests] : "", feel ? ui.feelLine[feel] : ""].filter(Boolean).join(" \u00b7 ")
                : "";
              return (
                <article key={c.id} className="cf-card" aria-label={txt.name}>
                  {c.photo ? (
                    <div className="cf-img"><Image src={c.photo.src} alt={txt.alt ?? c.photo.alt} width={c.photo.w} height={c.photo.h} sizes={sizes} style={{ objectPosition: c.photo.pos }} /></div>
                  ) : (
                    <div className="cf-img cf-fb" aria-hidden="true">{txt.name}</div>   /* NEEDS PHOTO (walkabout) */
                  )}
                  {c.photo?.credit && <p className="cf-credit">{c.photo.credit}</p>}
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
                  <Link className="cf-btn" href={href(c.id, fmt?.id)}>{ui.bookConcert}</Link>
                </article>
              );
            })}
          </div>
          {afterConcerts}
        </section>
      )}
    </section>
  );
}
