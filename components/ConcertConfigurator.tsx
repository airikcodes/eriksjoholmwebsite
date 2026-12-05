"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  CONCERT_CONCEPTS, CONCERT_FORMATS, CONFIG_EXTRA_CONCEPTS, CONFIG_FEELS, CONFIG_GUESTS, CONFIG_OCCASIONS, suggestLineup,
  type ConfigFeel, type ConfigGuests,
} from "@/data/concertFormats";

/* Guided concert configurator: three taps (occasion, guests and place, feel), one step visible at a time, then a result card
   with a suggested evening, a rule-based lineup (changeable) and "Send this request". Self-contained and reusable
   (props: locale + the dictionary block ui.concerts), so it can be dropped into the landing-page concierge later (not wired there yet).
   The request link goes to /<locale>?concept=&format=&guests=&feel=#book-concert, read by components/BookingConversation.tsx.
   All texts: dictionaries ui.concerts (DRAFT for Erik). Occasions without a photo get the typographic fallback (NEEDS PHOTO). */

export type ConfiguratorUi = {
  configHeading: string; configSub: string; stepOf: string; q1: string; q2: string; q3: string; back: string; restart: string;
  resultHeading: string; setLine: string; changeLineup: string; send: string;
  occasions: Record<string, string>; guests: Record<string, string>; feel: Record<string, string>;
  duration: Record<string, string>; feelLine: Record<string, string>;
  concepts: Record<string, { name: string; text: string; alt?: string }>;
};

const ALL = [...CONCERT_CONCEPTS, ...CONFIG_EXTRA_CONCEPTS];
const shortName = (n: string) => n.replace(/^Erik Sjøholm\s+/, "");

const CSS = `
.cfg { border: 1px solid rgba(var(--fg-rgb),0.12); border-radius: 6px; padding: clamp(1.25rem, 4vw, 2.5rem); background: rgba(var(--fg-rgb),0.03); }
.cfg-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 2.75rem; }
.cfg-step { font-family: var(--font-inter); font-size: 0.8rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-ink-body); }
.cfg-link { background: none; border: 0; padding: 0.6rem 0.25rem; min-height: 2.75rem; cursor: pointer; font-family: var(--font-inter); font-size: 0.85rem; color: var(--color-ink-body); text-decoration: underline; text-underline-offset: 3px; }
.cfg-link:hover, .cfg-link:focus-visible { color: var(--accent-ink); outline: none; }
.cfg-link:focus-visible, .cfg-opt:focus-visible, .cfg-lu:focus-visible, .cfg-send:focus-visible { box-shadow: 0 0 0 2px #E8B54D; }
.cfg-q { font-family: var(--font-cormorant); font-weight: 300; font-size: clamp(1.6rem, 4.5vw, 2.4rem); line-height: 1.15; color: var(--color-ink-primary); margin: 0.75rem 0 1.5rem; outline: none; }
.cfg-opts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 11.5rem), 1fr)); gap: 0.75rem; }
.cfg-opt { min-height: 4rem; padding: 0.9rem 1.1rem; text-align: left; cursor: pointer; border: 1px solid rgba(var(--fg-rgb),0.25); border-radius: 4px; background: transparent; color: var(--color-ink-primary); font-family: var(--font-inter); font-size: 1rem; line-height: 1.35; transition: background-color 180ms, border-color 180ms, color 180ms; }
.cfg-opt:hover { border-color: var(--accent-ink); background: rgba(var(--fg-rgb),0.05); }
.cfg-opt[aria-pressed="true"] { border-color: var(--accent-ink); color: var(--accent-ink); }
.cfg-res { display: grid; grid-template-columns: minmax(0, 15rem) minmax(0, 1fr); gap: clamp(1.25rem, 4vw, 2.5rem); align-items: start; margin-top: 0.75rem; }
.cfg-photo { position: relative; overflow: hidden; border-radius: 3px; aspect-ratio: 4 / 5; background: #16130f; }
.cfg-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.cfg-fb { display: flex; align-items: center; justify-content: center; padding: 1.25rem; text-align: center; background: radial-gradient(ellipse at 50% 35%, #2a2318 0%, #16130f 70%); color: #f3ead8; font-family: var(--font-cormorant); font-weight: 300; font-size: 1.8rem; line-height: 1.1; }
.cfg-title { font-family: var(--font-cormorant); font-weight: 400; font-size: clamp(1.6rem, 4vw, 2.2rem); line-height: 1.15; color: var(--color-ink-primary); margin: 0; outline: none; }
.cfg-sum { font-family: var(--font-inter); font-size: 0.95rem; line-height: 1.6; color: var(--accent-ink); margin-top: 0.5rem; }
.cfg-txt { font-family: var(--font-inter); font-size: 0.95rem; line-height: 1.75; color: var(--color-ink-body); margin-top: 0.75rem; max-width: 48ch; }
.cfg-lab { font-family: var(--font-inter); font-size: 0.75rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-ink-body); margin-top: 1.25rem; }
.cfg-lus { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; border: 0; padding: 0; }
.cfg-lu { min-height: 2.75rem; padding: 0.5rem 1.1rem; cursor: pointer; border: 1px solid rgba(var(--fg-rgb),0.25); border-radius: 999px; background: transparent; color: var(--color-ink-primary); font-family: var(--font-inter); font-size: 0.9rem; }
.cfg-lu[aria-pressed="true"] { border-color: var(--accent-ink); color: var(--accent-ink); background: rgba(var(--fg-rgb),0.05); }
.cfg-send { display: inline-block; margin-top: 1.5rem; min-height: 3rem; font-family: var(--font-inter); font-size: 0.8rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--page-solid); background: var(--accent-ink); border: 1px solid var(--accent-ink); padding: 1rem 2rem; transition: opacity 200ms; }
.cfg-send:hover { opacity: 0.88; }
@media (max-width: 640px) { .cfg-res { grid-template-columns: 1fr; } .cfg-photo { aspect-ratio: 16 / 10; } .cfg-send { display: block; text-align: center; } }
@media (prefers-reduced-motion: reduce) { .cfg-opt, .cfg-send { transition: none; } }
`;

export default function ConcertConfigurator({ locale, ui }: { locale: string; ui: ConfiguratorUi }) {
  const [step, setStep] = useState(0);   // 0 occasion, 1 guests, 2 feel, 3 result
  const [occ, setOcc] = useState<string | null>(null);
  const [guests, setGuests] = useState<ConfigGuests | null>(null);
  const [feel, setFeel] = useState<ConfigFeel | null>(null);
  const [lineup, setLineup] = useState<string | null>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => { if (moved.current) headRef.current?.focus({ preventScroll: false }); }, [step]);

  const go = (n: number) => { moved.current = true; setStep(n); };
  const pickOcc = (id: string) => { setOcc(id); go(1); };
  const pickGuests = (g: ConfigGuests) => { setGuests(g); go(2); };
  const pickFeel = (f: ConfigFeel) => {
    setFeel(f); setLineup(null);
    go(3);
  };
  const restart = () => { setOcc(null); setGuests(null); setFeel(null); setLineup(null); go(0); };

  const concept = ALL.find((c) => c.id === occ);
  const txt = occ ? ui.concepts[occ] : undefined;
  const suggested = concept && guests && feel ? suggestLineup(guests, feel, concept.works) : null;
  const chosen = lineup ?? suggested;
  const fmt = CONCERT_FORMATS.find((f) => f.id === chosen);

  const q = [ui.q1, ui.q2, ui.q3][step];
  const stepText = ui.stepOf.replace("{n}", String(Math.min(step + 1, 3)));

  let body: React.ReactNode = null;
  if (step === 0) {
    body = <div className="cfg-opts">{CONFIG_OCCASIONS.map((id) => <button key={id} type="button" className="cfg-opt" aria-pressed={occ === id} onClick={() => pickOcc(id)}>{ui.occasions[id]}</button>)}</div>;
  } else if (step === 1) {
    body = <div className="cfg-opts">{CONFIG_GUESTS.map((id) => <button key={id} type="button" className="cfg-opt" aria-pressed={guests === id} onClick={() => pickGuests(id)}>{ui.guests[id]}</button>)}</div>;
  } else if (step === 2) {
    body = <div className="cfg-opts">{CONFIG_FEELS.map((id) => <button key={id} type="button" className="cfg-opt" aria-pressed={feel === id} onClick={() => pickFeel(id)}>{ui.feel[id]}</button>)}</div>;
  }

  const href = concept && guests && feel && fmt
    ? `/${locale}?concept=${concept.id}&format=${fmt.id}&guests=${guests}&feel=${feel}#book-concert`
    : `/${locale}#book-concert`;

  return (
    <section className="cfg" aria-labelledby="cfg-h">
      <style>{CSS}</style>
      <h2 id="cfg-h" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{ui.configHeading}</h2>
      <div className="cfg-top">
        <span className="cfg-step" aria-live="polite">{step < 3 ? stepText : ui.resultHeading}</span>
        <span>
          {step > 0 && step < 3 && <button type="button" className="cfg-link" onClick={() => go(step - 1)}>{ui.back}</button>}
          {step > 0 && <button type="button" className="cfg-link" onClick={restart}>{ui.restart}</button>}
        </span>
      </div>

      {step < 3 && (
        <>
          <h3 ref={headRef} tabIndex={-1} className="cfg-q">{step === 0 ? <><span style={{ display: "block", fontFamily: "var(--font-inter)", fontSize: "0.95rem", color: "var(--color-ink-body)", marginBottom: "0.4rem" }}>{ui.configSub}</span>{q}</> : q}</h3>
          {body}
        </>
      )}

      {step === 3 && concept && txt && guests && feel && fmt && (
        <div className="cfg-res">
          {concept.photo ? (
            <div className="cfg-photo"><Image src={concept.photo.src} alt={txt.alt ?? concept.photo.alt} width={concept.photo.w} height={concept.photo.h} sizes="(min-width: 641px) 240px, 90vw" style={{ objectPosition: concept.photo.pos }} /></div>
          ) : (
            <div className="cfg-photo cfg-fb" aria-hidden="true">{txt.name}</div>   /* NEEDS PHOTO */
          )}
          <div>
            <h3 ref={headRef} tabIndex={-1} className="cfg-title">{txt.name}</h3>
            <p className="cfg-sum">{[shortName(fmt.name), ui.duration[guests], ui.feelLine[feel]].join(" · ")}</p>
            <p className="cfg-txt">{txt.text}</p>
            <p className="cfg-txt" style={{ marginTop: "0.5rem" }}>{ui.setLine}</p>
            <p className="cfg-lab" id="cfg-lu-l">{ui.changeLineup}</p>
            <div className="cfg-lus" role="group" aria-labelledby="cfg-lu-l">
              {CONCERT_FORMATS.filter((f) => concept.works.includes(f.id)).map((f) => (
                <button key={f.id} type="button" className="cfg-lu" aria-pressed={chosen === f.id} onClick={() => setLineup(f.id)}>{shortName(f.name)}</button>
              ))}
            </div>
            <Link className="cfg-send" href={href}>{ui.send}</Link>
          </div>
        </div>
      )}
    </section>
  );
}
