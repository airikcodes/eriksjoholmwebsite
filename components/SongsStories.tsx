"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import SongConcierge, { type SongConciergeProps } from "./SongConcierge";
import AlbumAccordion, { type AccGroup, ViewPill, type View } from "./AlbumAccordion";
import { CONCERT_FORMATS } from "@/data/concertFormats";
import { useUI } from "./UIProvider";
import MomentsGrid from "./MomentsGrid";
import { SHOW_PAGE_SLUGS } from "@/data/shows";
import ShowWindow, { ALL_SHOW_IDS, SHOW_TAGS, matchShows, type ShowTexts } from "./ShowWindow";

/* One section, three tabs (Songs, Concerts, Storytelling; Concerts is a link to its page). The concierge (heading, tabs, typed field, chips) is shared and follows the active tab:
   Songs  -> song search + cover wall;  Stories -> client-side match over the shows + the show cards.
   Both panels stay mounted (state such as open/closed is kept); the inactive one is hidden. */

type Tab = "songs" | "stories" | "concerts" | "news" | "info";
const TABS: Tab[] = ["songs", "concerts", "stories", "info"];   // News tab removed 2026-12-07 (News lives in the menu); its panel code stays dormant

export type SongsStoriesLabels = {
  tabSongs: string; tabStories: string; tabConcerts: string; tabInfo: string; tabNews: string; infoItems: { label: string; sub: string; href: string; img: string; img2?: string; color?: boolean; soft?: boolean }[]; concertsHref: string; contactHref: string; tabsLabel: string; locale: string;
  storyPrompt: string; storyChips: { surprise: string; english: string; families: string };
  storyNoMatch: string; storyShowAll: string;
};

export default function SongsStories({ concierge, acc, shows, labels, news }: {
  concierge: SongConciergeProps;
  acc: { label: string; allLabel: string; closeLabel: string; groups: AccGroup[] };
  shows: { texts: ShowTexts; allLabel: string; lessLabel: string };
  labels: SongsStoriesLabels;
  news?: React.ReactNode;   // the News tab panel (server-rendered note cards)
}) {
  const uiFormats = useUI().concerts.formats as Record<string, string>;
  const fmtDesc = (id: string) => uiFormats[id];
  const [tab, setTab] = useState<Tab>("songs");
  // 2026-12-10: the floating view pills belong to one tab each; the html attribute lets the CSS hide the other tab's pill (the songs pill was showing over Storytelling)
  useEffect(() => { document.documentElement.setAttribute("data-ss-tab", tab); return () => document.documentElement.removeAttribute("data-ss-tab"); }, [tab]);
  const [infoView, setInfoView] = useState<View>("list");
  const [order, setOrder] = useState<string[] | null>(null);   // filtered / reordered story ids (null = all, default order)
  const [noMatch, setNoMatch] = useState(false);
  const [chip, setChip] = useState<string | null>(null);
  const uid = useId();
  const ids = {
    t: { songs: `${uid}-t-songs`, stories: `${uid}-t-stories`, concerts: `${uid}-t-concerts`, news: `${uid}-t-news`, info: `${uid}-t-info` },
    p: { songs: `${uid}-p-songs`, stories: `${uid}-p-stories`, concerts: `${uid}-p-concerts`, news: `${uid}-p-news`, info: `${uid}-p-info` },
  };
  const btnRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ songs: null, stories: null, concerts: null, news: null, info: null });

  const resetStories = useCallback(() => { setOrder(null); setNoMatch(false); setChip(null); }, []);
  const choose = useCallback((t: Tab, focus = false) => {
    setTab(t);
    if (t === "concerts" || t === "stories") window.dispatchEvent(new CustomEvent("book:type", { detail: t === "concerts" ? "concert" : "story" }));   // preselect the matching type in the request section
    resetStories();
    if (focus) btnRefs.current[t]?.focus();
  }, [resetStories]);

  useEffect(() => { const h = () => choose("songs"); window.addEventListener("ss-view", h); return () => window.removeEventListener("ss-view", h); }, [choose]);

  // Deep links: #songs, #stories (and the older #shows) open the matching tab and scroll to the section.
  useEffect(() => {
    /* Es Devlin bar: while the bar is stuck to the top, hide the fixed language corner so it does not sit on top of "Songs". */
    const html = document.documentElement;
    const check = () => {
      const bar = document.querySelector<HTMLElement>("#listen .ss-tabs");
      if (!bar || !html.hasAttribute("data-home")) { html.removeAttribute("data-bar-stuck"); return; }
      if (bar.getBoundingClientRect().top <= 1) html.setAttribute("data-bar-stuck", ""); else html.removeAttribute("data-bar-stuck");
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); html.removeAttribute("data-bar-stuck"); };
  }, []);
  useEffect(() => {
    const apply = () => {
      let h = window.location.hash;
      // Next's client router can hand back a cached "/#info" and append the hash again ("/#info#info", "/#info#stories"): the last tab word is the one meant; tidy the address bar
      if ((h.match(/#/g) ?? []).length > 1) {
        h = `#${h.split("#").filter(Boolean).pop()}`;
        window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${h}`);
      }
      const t: Tab | null = h === "#stories" || h === "#shows" ? "stories" : h === "#news" ? "news" : h === "#info" || h === "#information" ? "info" : h === "#concerts" ? "concerts" : h === "#songs" || h === "#listen" ? "songs" : null;
      if (!t) return;
      setTab(t);
      if (t === "concerts" || t === "stories") window.dispatchEvent(new CustomEvent("book:type", { detail: t === "concerts" ? "concert" : "story" }));
      requestAnimationFrame(() => {
        const el = document.getElementById("listen");
        if (!el) return;
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
        if (lenis) lenis.scrollTo(el, { duration: 1.0 }); else el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    apply();
    // arriving by client-side navigation (e.g. the back link on a concert page): the URL hash and Next's own scroll reset can land after this effect, so apply again shortly
    const timers = [150, 600].map((ms) => window.setTimeout(apply, ms));
    window.addEventListener("hashchange", apply);
    return () => { window.removeEventListener("hashchange", apply); timers.forEach(clearTimeout); };
  }, []);

  function pickFormat(id: string) {
    const h = `#book-concert-${id}`;
    // eslint-disable-next-line react-hooks/immutability -- intentional browser API write (location / local timer variable), not React state
    window.location.assign(`${labels.contactHref}${h}`);   // the booking sheet now lives on the Contact page and reads the hash there (components/BookingConversation.tsx)
  }

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = TABS.indexOf(tab);
    let n: Tab | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = TABS[(i + 1) % TABS.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = TABS[(i + TABS.length - 1) % TABS.length];
    else if (e.key === "Home") n = "songs";
    else if (e.key === "End") n = "info";
    if (n) { e.preventDefault(); choose(n, true); }
  }

  const tabs = (
    <div className="ss-tabs ss-tabs-eq" role="tablist" aria-label={labels.tabsLabel} onKeyDown={onKey}>
      {TABS.map((t) => (
        <button
          key={t}
          ref={(el) => { btnRefs.current[t] = el; }}
          type="button"
          role="tab"
          id={ids.t[t]}
          aria-selected={tab === t}
          aria-controls={ids.p[t]}
          tabIndex={tab === t ? 0 : -1}
          className="ss-tab"
          onClick={() => choose(t)}
        >
          {t === "songs" ? labels.tabSongs : t === "stories" ? labels.tabStories : t === "news" ? labels.tabNews : t === "info" ? labels.tabInfo : labels.tabConcerts}
        </button>
      ))}
    </div>
  );

  function onStoryQuery(q: string) {
    setChip(null);
    const found = matchShows(q, shows.texts);
    if (found.length > 0) { setOrder(found); setNoMatch(false); } else { setOrder(null); setNoMatch(true); }
  }
  function onStoryChip(id: string) {
    if (chip === id) { resetStories(); return; }
    setChip(id); setNoMatch(false);
    if (id === "surprise") setOrder([ALL_SHOW_IDS[Math.floor(Math.random() * ALL_SHOW_IDS.length)]]);
    else if (id === "english") setOrder(SHOW_TAGS.english);
    else if (id === "families") setOrder(SHOW_TAGS.families);
  }

  const status = (
    <div className="ss-status" aria-live="polite">
      {noMatch && <p>{labels.storyNoMatch}</p>}
      {order && (
        <button type="button" className="ss-reset" onClick={resetStories}>{labels.storyShowAll}</button>
      )}
    </div>
  );

  return (
    <section id="listen" aria-label={concierge.title} className="ts-section">
      <div className="ts-inner conc-split">
        <div className="conc-main hero-panel">
          <SongConcierge
            {...concierge}
            mode={tab === "news" || tab === "info" ? "concerts" : tab}
            tabs={tabs}
            storyPrompt={labels.storyPrompt}
            storyChips={[
              { id: "surprise", label: labels.storyChips.surprise },
              { id: "english", label: labels.storyChips.english },
              { id: "families", label: labels.storyChips.families },
            ]}
            activeStoryChip={chip}
            onStoryQuery={onStoryQuery}
            onStoryChip={onStoryChip}
          />
          <div className="ss-panels">
            <div role="tabpanel" id={ids.p.songs} aria-labelledby={ids.t.songs} hidden={tab !== "songs"} className="ss-panel">
              <AlbumAccordion label={acc.label} allLabel={acc.allLabel} closeLabel={acc.closeLabel} groups={acc.groups} active={tab === "songs"} />
            </div>
            <div role="tabpanel" id={ids.p.stories} aria-labelledby={ids.t.stories} hidden={tab !== "stories"} className="ss-panel">
              <div className="bk-shows">
                <ShowWindow startOpen showHrefs={Object.fromEntries(SHOW_PAGE_SLUGS.map((id) => [id, `/${labels.locale}/stories/${id}`]))} texts={shows.texts} allLabel={shows.allLabel} lessLabel={shows.lessLabel} order={order} status={status} />
              </div>
            </div>
            <div role="tabpanel" id={ids.p.news} aria-labelledby={ids.t.news} hidden={tab !== "news"} className="ss-panel">
              <div style={{ width: "min(800px, 100%)", margin: "0 auto", paddingBottom: "6rem" }}>{news}</div>
            </div>
            <div role="tabpanel" id={ids.p.info} aria-labelledby={ids.t.info} hidden={tab !== "info"} className="ss-panel">
              {/* 2026-12-10: Information = the index as a list inside the bar (replaces the full-screen index overlay on the home page) */}
              {infoView === "list" ? (
                <ul className="ss-info-list">
                  {(labels.infoItems ?? []).map((it) => (
                    <li key={it.href}><Link href={it.href} className="ss-info-row" scroll={false}><span className="ss-info-title">{it.label}</span><span className="ss-info-sub">{it.sub}</span></Link></li>
                  ))}
                </ul>
              ) : (
                <ul className="ss-info-grid">
                  {(labels.infoItems ?? []).map((it) => (
                    <li key={it.href}><Link href={it.href} className="ss-info-card" scroll={false}><span className="ss-info-img" data-two={it.img2 ? "1" : "0"} data-color={it.color ? "1" : "0"} data-soft={it.soft ? "1" : "0"} style={it.img2 ? undefined : { backgroundImage: `url(${it.img})` }} aria-hidden="true">{it.img2 ? (<><span style={{ backgroundImage: `url(${it.img})` }} /><span style={{ backgroundImage: `url(${it.img2})` }} /></>) : null}</span><span className="ss-info-title">{it.label}</span></Link></li>
                  ))}
                </ul>
              )}
              <ViewPill view={infoView} setView={setInfoView} show={tab === "info"} views={["list", "spectrum"]} />
            </div>
            <div role="tabpanel" id={ids.p.concerts} aria-labelledby={ids.t.concerts} hidden={tab !== "concerts"} className="ss-panel">
              <style>{`
/* 2026-12-07: storytelling shows two per row (desktop/tablet) */
@media (min-width:701px){ #listen .conc-fan { grid-template-columns: minmax(0, 520px); justify-content: center; max-width: min(800px, 100%); gap: clamp(4rem, 8vw, 6.5rem) 0; padding: clamp(1.5rem, 3vw, 2.5rem) 0 clamp(6rem, 10vw, 9rem); }
#listen .ss-tabs { margin-bottom: 1.5rem !important; }
#listen .ss-panels { min-height: 0 !important; } }
/* 2026-12-07: song wall three per row */
#listen .acc-grid { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; gap: 2.75rem 1.4rem; }
/* 2026-12-09 QA: five covers per row left ~50 px columns on phones and broke titles mid-word ("Barndo/msåre...", "Drömma/r"). Phones: three per row (two on very narrow screens), as globals.css always intended. */
@media (max-width:640px){ #listen .acc-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 1.9rem .8rem; } #listen .acc-title { overflow-wrap: break-word; } }
@media (max-width:360px){ #listen .acc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }
/* 2026-12-07: in-place Spotify preview: play badge on hover, embed replaces the cover */
#listen .acc-play { position: absolute; right: 10px; bottom: 10px; width: 40px; height: 40px; border-radius: 50%; background: rgba(0,0,0,.72); color: #fff; display: flex; align-items: center; justify-content: center; opacity: 0; transform: scale(.9); transition: opacity .2s ease, transform .2s ease; pointer-events: none; }
#listen .acc-item:hover .acc-play, #listen .acc-item:focus-visible .acc-play { opacity: 1; transform: scale(1); }
#listen .acc-player { display: block; border-radius: 0 !important; }
#listen .acc-info-close { color: #8A8478; border-bottom-color: #8A8478; }
#listen .acc-info { display: flex; flex-direction: column; gap: .5rem; margin-top: .6rem; align-items: center; }
#listen .acc-info-line { font-size: .72rem; letter-spacing: .14em; text-transform: uppercase; color: #8A8478; }
#listen .acc-info-links { display: flex; gap: 1.1rem; flex-wrap: wrap; justify-content: center; }
#listen .acc-info-a { font-size: .85rem; font-weight: 600; color: #000; border-bottom: 1px solid #000; cursor: pointer; }
#listen .acc-item[data-playing="1"] .acc-cover { outline: 2px solid #000; outline-offset: 3px; }
#listen .acc-panel { grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; gap: .45rem; padding: 0 0 .5rem; margin-top: .25rem; }
#listen .acc-info-close { background: none; border: 0; border-bottom: 1px solid #8A8478; padding: 0; font-family: inherit; }
#listen .ss-tabs .ss-tab { padding-left: 0 !important; padding-right: 0 !important; min-width: 0 !important; }
#listen .ss-tabs .ss-tab::after { display: none !important; }
#listen .ss-tabs .ss-tab:nth-child(1) { justify-self: start; }
#listen .ss-tabs .ss-tab:nth-child(2) { justify-self: center; }
#listen .ss-tabs .ss-tab:nth-child(3) { justify-self: end; }
#listen .own-player { display: flex; align-items: center; gap: 1rem; width: min(440px, 100%); padding: .9rem 1.1rem; background: #000; color: #fff; }
#listen .own-btn { flex: none; width: 44px; height: 44px; border-radius: 50%; border: 0; background: #fff; color: #000; display: flex; align-items: center; justify-content: center; cursor: pointer; }
#listen .own-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: .45rem; }
#listen .own-title { font-weight: 600; font-size: .95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
#listen .own-bar { height: 14px; display: flex; align-items: center; cursor: pointer; background: linear-gradient(rgba(255,255,255,.28), rgba(255,255,255,.28)) center / 100% 2px no-repeat; }
#listen .own-bar span { display: block; height: 2px; background: #fff; }
#listen .own-time { font-size: .72rem; letter-spacing: .08em; color: rgba(255,255,255,.7); }
#listen .acc-noaudio { font-size: .8rem; letter-spacing: .08em; color: #8A8478; }
/* storytelling cards: title and credit on the photo only; the description stays for screen readers */
/* 2026-12-09 night audit: the hidden tag is absolutely positioned; without a positioned card it escaped the swipe row and let phones scroll the whole page sideways */
#listen .conc-fan .conc-show { position: relative; }
/* 2026-12-10: phones: storytelling shows stack vertically, one per row, instead of a sideways swipe row */
@media (max-width:640px){ #listen .conc-fan { grid-auto-flow: row !important; grid-auto-columns: auto !important; grid-template-columns: minmax(0, 1fr) !important; overflow: visible !important; scroll-snap-type: none !important; padding: 0 1.25rem 4rem !important; gap: 2.5rem 0 !important; } #listen .conc-fan .conc-cover { scroll-snap-align: none; } }
#listen .conc-fan .conc-tag { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* 2026-12-08: storytelling cards: show name and performers sit below the image, left aligned, in Inter (Erik's test) */
#listen .conc-fan .conc-cover { overflow: visible !important; margin-bottom: 3.6rem; }
#listen .conc-fan .conc-cover img { border-radius: 3px; height: 100%; object-fit: cover; }
#listen .conc-fan .conc-ov { top: 100%; bottom: auto; background: none; padding: .7rem 0 0; gap: .15rem; color: #1c1a17; text-align: left; align-items: flex-start; }
#listen .conc-fan .conc-ov strong { font-family: var(--font-inter), system-ui, sans-serif; font-weight: 600; font-size: .92rem !important; letter-spacing: 0; text-transform: uppercase; line-height: 1.25; white-space: normal !important; }
#listen .conc-fan .conc-ov em { font-family: var(--font-inter), system-ui, sans-serif; font-style: normal; font-size: .8rem; opacity: .65; line-height: 1.3; white-space: normal !important; }
/* 2026-12-07: title hidden (kept for screen readers); the tabs follow the Es Devlin look: bare uppercase words, no pill, a hairline under the active one */
#listen .concierge-heading { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; margin: 0 !important; }
#listen .ss-tabs, #listen .ss-tabs.ss-tabs-eq { display: grid !important; grid-template-columns: 1fr auto 1fr !important; justify-content: stretch; grid-auto-flow: row; width: min(800px, 100%) !important; border: 0; background: transparent; padding: 0; border-radius: 0; gap: clamp(1.5rem, 5vw, 3.5rem); margin: 0 auto 3rem; }
#listen .ss-tabs .ss-tab { min-width: 0; min-height: 40px; padding: 0 0 .5rem; border-radius: 0; background: transparent !important; color: #9A958A; font-size: 1.15rem; font-weight: 600; letter-spacing: .01em; line-height: 1.2; border-bottom: 2px solid transparent; transition: color .25s ease, border-color .25s ease; }
#listen .ss-tabs .ss-tab:hover { color: #000; }
#listen .ss-tabs .ss-tab[aria-selected="true"] { background: transparent !important; color: #000; border-bottom-color: #000; }
#listen .ss-tabs .ss-tab:focus-visible { outline: none; }
@media (max-width:640px){ #listen .ss-tabs, #listen .ss-tabs.ss-tabs-eq { grid-template-columns: repeat(3, auto) !important; justify-content: space-between; gap: .6rem; } #listen .ss-tabs .ss-tab { letter-spacing: 0; font-size: .86rem; white-space: nowrap; justify-self: auto !important; } }
/* 2026-12-10: Es Devlin bar. Four words (Songs, Concerts, Storytelling, Information) spread over the full window width, not the content column, sitting close under the hero video */
#listen .ss-tabs, #listen .ss-tabs.ss-tabs-eq { display: flex !important; justify-content: space-between; align-items: flex-start; width: 100vw !important; max-width: none; margin: 0 0 3.5rem calc(50% - 50vw) !important; padding: 0 clamp(1rem, 2.4vw, 2.5rem); box-sizing: border-box; gap: 1rem; }
#listen .ss-tabs .ss-tab { flex: 0 0 auto; text-transform: uppercase; }
html[data-home] #listen.ts-section { padding-top: clamp(.5rem, 1vw, .875rem) !important; }
html[data-home] #listen .ss-tabs, html[data-home] #listen .ss-tabs.ss-tabs-eq { position: sticky; top: 0; z-index: 90; background: #FCFAF6; padding-top: .75rem; padding-bottom: .5rem; margin-bottom: 2.5rem !important; }
html[data-home] #listen .ss-tabs-wrap, html[data-home] #listen .conc-main > div:has(> .ss-tabs) { display: contents; }   /* sticky needs the bar's containing block to be the whole section, not its 60px wrapper */
/* 2026-12-10: Information list (title left, short line right, hairlines between rows) */
#listen .ss-info-list { list-style: none; margin: 0 auto; padding: clamp(1.5rem, 3vw, 2.5rem) 0 clamp(6rem, 10vw, 9rem); width: min(800px, 100%); }
#listen .ss-info-row { display: flex; align-items: baseline; justify-content: space-between; gap: 1.5rem; padding: .6rem 0; border-bottom: 1px solid rgba(28,26,23,.1); text-decoration: none; color: inherit; }
#listen .ss-info-list .ss-info-sub { text-align: right; }
#listen .ss-info-row:hover .ss-info-title, #listen .ss-info-row:focus-visible .ss-info-title { color: #C8922A; }
@media (max-width:640px){ #listen .ss-info-row { flex-direction: column; align-items: flex-start; gap: .25rem; } #listen .ss-info-list .ss-info-sub { text-align: left; } }
#listen .ss-info-grid { list-style: none; margin: 0 auto; padding: clamp(1.5rem, 3vw, 2.5rem) 0 clamp(6rem, 10vw, 9rem); width: min(800px, 100%); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(1.5rem, 2.5vw, 2rem) clamp(1rem, 2vw, 1.75rem); }
#listen .ss-info-grid > li { min-width: 0; }
#listen .ss-info-card { display: flex; flex-direction: column; gap: .2rem; text-decoration: none; color: inherit; }
#listen .ss-info-img { display: block; aspect-ratio: 4 / 3; width: 100%; background-size: cover; background-position: center; background-color: #E9E4DA; margin-bottom: .6rem; transition: opacity .25s ease; }
#listen .ss-info-img[data-two="1"] { display: grid; grid-template-columns: 1fr 1fr; gap: 0; background: #F8F2E7; }
#listen .ss-info-img[data-two="1"] > span { background-size: cover; background-position: center; background-color: transparent; }
#listen .ss-info-title { font-size: 1.15rem; line-height: 1.25; font-weight: 600; letter-spacing: .01em; text-transform: uppercase; }
#listen .ss-info-sub { font-size: .75rem; letter-spacing: .05em; text-transform: uppercase; color: #9A958A; }
#listen .ss-info-card:hover .ss-info-title, #listen .ss-info-card:focus-visible .ss-info-title { color: #C8922A; }
#listen .ss-info-img { filter: none; transition: filter .35s ease, opacity .25s ease; }   /* colour cards, light Canon-style grade baked into the images */
#listen .ss-info-img[data-soft="1"] { filter: saturate(.45) brightness(1.05); }   /* News + Shop: light warm white to sit with the photo cards */
@media (max-width:640px){ #listen .ss-info-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
#listen { overflow-x: clip; }   /* the bar is 100vw wide: never let it add a sideways scroll */
html[data-home] .hamburger[data-inner="false"][data-open="false"] { display: none !important; }
@media (max-width:640px){ #listen .ss-tabs, #listen .ss-tabs.ss-tabs-eq { padding: 0 1rem; gap: .4rem; } #listen .ss-tabs .ss-tab { font-size: clamp(.62rem, 3.05vw, .8rem); letter-spacing: 0; } }
/* 2026-12-07: everything is shown at once; the "all / close" toggles are hidden */
#listen .acc-open, #listen .acc-end, #listen .acc-close { display: none !important; }
/* responsive (2026-12-05): the segmented toggles never exceed the column on phones */
@media (max-width:640px){
.ss-tabs{max-width:100%}
.ss-tabs .ss-tab{min-width:0;flex:1 1 auto;padding:0 .8rem;letter-spacing:.06em;white-space:nowrap}
.ss-tabs.ss-tabs-eq{grid-auto-columns:minmax(0,auto);width:fit-content}
.ss-tabs.ss-tabs-eq .ss-tab::after{display:none}
}
@media (max-width:380px){.ss-tabs .ss-tab{padding:0 .55rem;letter-spacing:.03em}}
/* Concerts tab: one text card per format, same card behaviour as .conc-cover (lift on hover, shadow, focus ring) */
.conc-fan--fmt { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 50rem; align-items: stretch; }   /* 2x2, same column width as the search box */
button.conc-fmt { display: flex; flex-direction: column; gap: 0.8rem; padding: 1.5rem 1.25rem 1.6rem; background: #FFFFFF; color: #1C1A17; text-align: left; border-radius: 3px; width: 100%; }
.conc-fmt strong { font-family: var(--font-cormorant), 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(1.25rem, 1.7vw, 1.6rem); line-height: 1.15; }
.conc-fmt span { font-family: var(--font-inter); font-size: 0.9rem; line-height: 1.6; color: #4A4640; }
`}</style>
              <MomentsGrid locale={labels.locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
