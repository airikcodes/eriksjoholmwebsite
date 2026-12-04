"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

export type ReqCopy = {
  tabLive: string; tabSong: string; tabsLabel: string; typeHead: string;
  songTitle: string; songSubject: string;
  occasion: string; occasionPh: string; occasions: string[];
  forWhom: string; forWhomPh: string;
  story: string; storyPh: string;
  lang: string; langPh: string; langs: string[]; langOther: string;
  needBy: string; needByPh: string;
  extra: string; extraPh: string;
};

export type BookCopy = {
  formTitle: string;
  name: string; namePh: string;
  org: string; orgPh: string;
  email: string; emailPh: string;
  piece: string; unsure: string;
  when: string; whenPh: string;
  about: string; aboutPh: string;
  eventLabel: string; eventPh: string; chips: string[];   // type of event: the options are the audience list
  submit: string; hint: string; subject: string; error: string;
  req: ReqCopy;
};

type Tab = "live" | "song";

const TO = "erik@eriksjoholm.com";
const PIECES = ["GLENN", "The Donkey's Jaw", "Freedombird", "Fox Fire", "Myths Unplugged", "The Whistler of Dreams", "Only You", "A Touch of Luck"];
const PICK_EVENT = "book:pick"; // fired by the show cards (ShowWindow)
export const BOOK_TAB_EVENT = "book:tab"; // fired by the two request buttons (BookingDisclosure): detail = "live" | "song"

// No mail server is set up for this site, so the enquiry opens the visitor's own
// email app with everything filled in. Nothing is sent from the site itself.
// Two request types share one sheet: both panels stay mounted (so each keeps its own values) and sit in the
// same grid cell, so the card is always as tall as the taller one and nothing jumps when switching.
export default function BookingForm({ c }: { c: BookCopy }) {
  const r = c.req;
  const [tab, setTab] = useState<Tab>("live");
  const [err, setErr] = useState(false);
  const [piece, setPiece] = useState(c.unsure);
  const uid = useId();
  const ids = { tLive: `${uid}-tl`, tSong: `${uid}-ts`, pLive: `${uid}-pl`, pSong: `${uid}-ps` };
  const btns = useRef<Record<Tab, HTMLButtonElement | null>>({ live: null, song: null });

  const choose = (t: Tab, focus = false) => { setTab(t); setErr(false); if (focus) requestAnimationFrame(() => btns.current[t]?.focus()); };

  useEffect(() => {
    const on = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (PIECES.includes(v)) { setPiece(v); setTab("live"); }   // a show card preselects the piece in the live-experience request
    };
    window.addEventListener(PICK_EVENT, on);
    return () => window.removeEventListener(PICK_EVENT, on);
  }, []);

  // #custom-song / #live-performance (slide CTAs) and the two request buttons (BOOK_TAB_EVENT) pick the tab, scroll to the sheet
  // and move focus to its first field. The form sits in a collapsible (BookingDisclosure) that opens on the same signals.
  useEffect(() => {
    const show = (t: Tab, focus: boolean) => {
      setTab(t);
      requestAnimationFrame(() => {
        const el = document.getElementById("bk-form");
        if (el) {
          const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
          if (lenis && !calm) lenis.scrollTo(el, { duration: 1.0, offset: -24 }); else el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
        }
        if (focus) requestAnimationFrame(() => (document.getElementById(t === "song" ? "bk-s-name" : "bk-name") as HTMLElement | null)?.focus({ preventScroll: true }));
      });
    };
    const fromHash = (focus: boolean) => {
      const h = window.location.hash;
      if (h !== "#custom-song" && h !== "#live-performance") return;
      show(h === "#custom-song" ? "song" : "live", focus);
    };
    const onHash = () => fromHash(true);
    const onTab = (e: Event) => show((e as CustomEvent<Tab>).detail, true);
    fromHash(false);
    window.addEventListener("hashchange", onHash);
    window.addEventListener(BOOK_TAB_EVENT, onTab);
    return () => { window.removeEventListener("hashchange", onHash); window.removeEventListener(BOOK_TAB_EVENT, onTab); };
  }, []);

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    let n: Tab | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "ArrowDown") n = tab === "live" ? "song" : "live";
    else if (e.key === "Home") n = "live";
    else if (e.key === "End") n = "song";
    if (n) { e.preventDefault(); choose(n, true); }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    let subject: string;
    let body: string;
    if (tab === "live") {
      if (!get("name") || !get("email")) { setErr(true); return; }
      subject = `${c.subject}: ${get("name")}`;
      body = [
        `${r.typeHead}: ${r.tabLive}`,
        "",
        `${c.name}: ${get("name")}`,
        `${c.org}: ${get("org")}`,
        `${c.email}: ${get("email")}`,
        get("event") ? `${c.eventLabel} ${get("event")}` : "",
        `${c.piece} ${get("piece")}`,
        `${c.when} ${get("when")}`,
        "",
        `${c.about}`,
        get("about"),
      ].join("\n");
    } else {
      if (!get("s_name") || !get("s_email")) { setErr(true); return; }
      subject = `${r.songSubject}: ${get("s_name")}`;
      body = [
        `${r.typeHead}: ${r.tabSong}`,
        "",
        `${c.name}: ${get("s_name")}`,
        `${c.email}: ${get("s_email")}`,
        `${r.occasion} ${get("occasion")}`,
        `${r.forWhom} ${get("forWhom")}`,
        `${r.lang} ${get("lang")}`,
        `${r.needBy} ${get("needBy")}`,
        "",
        `${r.story}`,
        get("story"),
        "",
        `${r.extra}`,
        get("extra"),
      ].join("\n");
    }
    setErr(false);
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const live = tab === "live";
  return (
    <form id="bk-form" className="bk-form" onSubmit={onSubmit} noValidate>
      <div className="ss-tabs bk-tabs" role="tablist" aria-label={r.tabsLabel} onKeyDown={onKey}>
        {(["live", "song"] as Tab[]).map((t) => (
          <button
            key={t}
            ref={(el) => { btns.current[t] = el; }}
            type="button"
            role="tab"
            id={t === "live" ? ids.tLive : ids.tSong}
            aria-selected={tab === t}
            aria-controls={t === "live" ? ids.pLive : ids.pSong}
            tabIndex={tab === t ? 0 : -1}
            className="ss-tab"
            onClick={() => choose(t)}
          >
            {t === "live" ? r.tabLive : r.tabSong}
          </button>
        ))}
      </div>
      <div className="bk-titles">
        <h3 className="bk-title font-[family-name:var(--font-cormorant)]" data-on={live} aria-hidden={!live}>{c.formTitle}</h3>
        <h3 className="bk-title font-[family-name:var(--font-cormorant)]" data-on={!live} aria-hidden={live}>{r.songTitle}</h3>
      </div>

      <div className="bk-panels">
        <div role="tabpanel" id={ids.pLive} aria-labelledby={ids.tLive} className="bk-panel bk-grid" data-on={live} inert={!live}>
          <div className="bk-f"><label htmlFor="bk-name">{c.name}</label>
            <input id="bk-name" name="name" autoComplete="name" placeholder={c.namePh} required /></div>
          <div className="bk-f"><label htmlFor="bk-org">{c.org}</label>
            <input id="bk-org" name="org" autoComplete="organization" placeholder={c.orgPh} /></div>
          <div className="bk-f"><label htmlFor="bk-email">{c.email}</label>
            <input id="bk-email" name="email" type="email" autoComplete="email" placeholder={c.emailPh} required /></div>
          <div className="bk-f"><label htmlFor="bk-event">{c.eventLabel}</label>
            <select id="bk-event" name="event" defaultValue="">
              <option value="">{c.eventPh}</option>
              {c.chips.map((x) => <option key={x}>{x}</option>)}
            </select></div>
          <div className="bk-f"><label htmlFor="bk-piece">{c.piece}</label>
            <select id="bk-piece" name="piece" value={piece} onChange={(e) => setPiece(e.target.value)}>
              <option>{c.unsure}</option>
              {PIECES.map((p) => <option key={p}>{p}</option>)}
            </select></div>
          <div className="bk-f"><label htmlFor="bk-when">{c.when}</label>
            <input id="bk-when" name="when" placeholder={c.whenPh} /></div>
          <div className="bk-f bk-f--full"><label htmlFor="bk-about">{c.about}</label>
            <textarea id="bk-about" name="about" placeholder={c.aboutPh} /></div>
        </div>

        <div role="tabpanel" id={ids.pSong} aria-labelledby={ids.tSong} className="bk-panel bk-grid" data-on={!live} inert={live}>
          <div className="bk-f"><label htmlFor="bk-s-name">{c.name}</label>
            <input id="bk-s-name" name="s_name" autoComplete="name" placeholder={c.namePh} required /></div>
          <div className="bk-f"><label htmlFor="bk-s-email">{c.email}</label>
            <input id="bk-s-email" name="s_email" type="email" autoComplete="email" placeholder={c.emailPh} required /></div>
          <div className="bk-f"><label htmlFor="bk-occasion">{r.occasion}</label>
            <select id="bk-occasion" name="occasion" defaultValue="">
              <option value="">{r.occasionPh}</option>
              {r.occasions.map((x) => <option key={x}>{x}</option>)}
            </select></div>
          <div className="bk-f"><label htmlFor="bk-lang">{r.lang}</label>
            <select id="bk-lang" name="lang" defaultValue="">
              <option value="">{r.langPh}</option>
              {[...r.langs, r.langOther].map((x) => <option key={x}>{x}</option>)}
            </select></div>
          <div className="bk-f"><label htmlFor="bk-for">{r.forWhom}</label>
            <input id="bk-for" name="forWhom" placeholder={r.forWhomPh} /></div>
          <div className="bk-f"><label htmlFor="bk-need">{r.needBy}</label>
            <input id="bk-need" name="needBy" placeholder={r.needByPh} /></div>
          <div className="bk-f bk-f--full"><label htmlFor="bk-story">{r.story}</label>
            <textarea id="bk-story" name="story" placeholder={r.storyPh} /></div>
          <div className="bk-f bk-f--full"><label htmlFor="bk-extra">{r.extra}</label>
            <input id="bk-extra" name="extra" placeholder={r.extraPh} /></div>
        </div>
      </div>

      {err && <p className="bk-err" role="alert">{c.error}</p>}
      <button type="submit" className="ts-btn ts-btn--solid">{c.submit}</button>
      <p className="bk-hint">{c.hint}</p>
    </form>
  );
}
