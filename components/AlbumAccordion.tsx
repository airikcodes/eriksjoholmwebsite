"use client";

import { Fragment, useState, useId, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { LOCALES, DEFAULT_LOCALE } from "@/lib/locales";
import { createPortal } from "react-dom";

// The wall of cover art above the concierge. Collapsed: exactly two full rows (captions included) with a crisp bottom edge,
// and the toggle button 2rem below; a sticky up-chevron pill (and the end button) closes the open wall from anywhere in it.
// Data comes from lib/library.ts via the page (grouped by year like /works), nothing is duplicated here.

export type AccEntry = { id: string; title: string; meta?: string; cover: string; href: string; spotifyUrl?: string; tidalUrl?: string; audioUrl?: string; kind?: string };
export type AccGroup = { key: string; label: string; entries: AccEntry[] };


function fmt(t: number) { if (!isFinite(t) || t < 0) t = 0; return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`; }

// Our own small player: plays the song's hosted audio the moment it opens (the click on the cover is the user's play).
function OwnPlayer({ src, title, cover }: { src: string; title: string; cover: string }) {
  const au = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [t, setT] = useState(0);
  const [d, setD] = useState(0);
  useEffect(() => {
    const a = au.current; if (!a) return;
    a.play().catch(() => {});
    const u = () => setT(a.currentTime), m = () => setD(a.duration || 0), p = () => setOn(true), z = () => setOn(false);
    a.addEventListener("timeupdate", u); a.addEventListener("loadedmetadata", m); a.addEventListener("play", p); a.addEventListener("pause", z); a.addEventListener("ended", z);
    return () => { a.pause(); a.removeEventListener("timeupdate", u); a.removeEventListener("loadedmetadata", m); a.removeEventListener("play", p); a.removeEventListener("pause", z); a.removeEventListener("ended", z); };
  }, [src]);
  const seek = (ev: React.MouseEvent<HTMLDivElement>) => { const a = au.current; if (!a || !d) return; const r = ev.currentTarget.getBoundingClientRect(); a.currentTime = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * d; };
  return (
    <div className="own-player">
      <audio ref={au} src={src} preload="auto" />
      <button type="button" className="own-btn" aria-label={on ? "Pause" : "Play"} onClick={() => { const a = au.current; if (!a) return; if (a.paused) a.play().catch(() => {}); else a.pause(); }}>
        {on ? <svg viewBox="0 0 24 24" width="22" height="22"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" /></svg> : <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>}
      </button>
      <div className="own-main">
        <span className="own-title">{title}</span>
        <div className="own-bar" role="slider" aria-label="Seek" aria-valuemin={0} aria-valuemax={Math.round(d)} aria-valuenow={Math.round(t)} onClick={seek}><span style={{ width: d ? `${(t / d) * 100}%` : 0 }} /></div>
        <span className="own-time">{fmt(t)} / {fmt(d)}</span>
      </div>
    </div>
  );
}

// Switch to true once every song has its own audio file (audioUrl); until then the Spotify embed plays.
const USE_OWN_PLAYER = false;

type SpCtl = { play: () => void; destroy?: () => void; addListener: (ev: string, cb: () => void) => void };
type SpApi = { createController: (el: HTMLElement, opts: object, cb: (c: SpCtl) => void) => void };
let spApi: Promise<SpApi> | null = null;
function loadSpotifyApi(): Promise<SpApi> {
  if (spApi) return spApi;
  spApi = new Promise((resolve) => {
    (window as unknown as { onSpotifyIframeApiReady?: (a: SpApi) => void }).onSpotifyIframeApiReady = (a) => resolve(a);
    const sc = document.createElement("script"); sc.src = "https://open.spotify.com/embed/iframe-api/v1"; sc.async = true; document.body.appendChild(sc);
  });
  return spApi;
}

// Spotify embed that starts playing as soon as it is ready (the click on the cover is the user's play).
function SpotifyPlayer({ url, title }: { url: string; title: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let ctl: SpCtl | null = null; let dead = false;
    const m = url.match(/open\.spotify\.com\/(album|track|playlist)\/([A-Za-z0-9]+)/);
    if (!m || !host.current) return;
    const el = document.createElement("div"); host.current.appendChild(el);
    loadSpotifyApi().then((api) => {
      if (dead) return;
      api.createController(el, { uri: `spotify:${m[1]}:${m[2]}`, width: "100%", height: 176 }, (c) => { ctl = c; c.addListener("ready", () => { if (!dead) c.play(); }); });
    });
    return () => { dead = true; try { ctl?.destroy?.(); } catch {} el.remove(); };
  }, [url]);
  return <div ref={host} aria-label={title} style={{ position: "absolute", top: -12, left: -12, width: "calc(100% + 24px)", height: 176 }} />;
}


// ── List / Spectrum / Timeline (after esdevlin.com/work) ─────────────────────────────────────────
export type View = "list" | "spectrum" | "timeline";
export type VEntry = AccEntry & { year: string };

// List: plain titles; the cover follows the cursor.
export function ListView({ entries, onSelect }: { entries: VEntry[]; onSelect?: (e: VEntry) => void }) {
  const [hov, setHov] = useState<{ src: string; x: number; y: number } | null>(null);
  return (
    <div className="lv" onMouseLeave={() => setHov(null)}>
      <ul>
        {entries.map((e) => (
          <li key={e.id}>
            {e.href ? (
              <Link href={e.href} className="lv-row" onMouseMove={(ev) => setHov({ src: e.cover, x: ev.clientX, y: ev.clientY })} onMouseEnter={(ev) => setHov({ src: e.cover, x: ev.clientX, y: ev.clientY })}>
                <span className="lv-t">{e.title}</span><span className="lv-k">{e.kind}</span><span className="lv-y">{e.year}</span>
              </Link>
            ) : (
              <span role="button" tabIndex={0} className="lv-row" onClick={() => onSelect?.(e)} onKeyDown={(ev) => { if (ev.key === "Enter") onSelect?.(e); }} onMouseMove={(ev) => setHov({ src: e.cover, x: ev.clientX, y: ev.clientY })} onMouseEnter={(ev) => setHov({ src: e.cover, x: ev.clientX, y: ev.clientY })}>
                <span className="lv-t">{e.title}</span><span className="lv-k">{e.kind}</span><span className="lv-y">{e.year}</span>
              </span>
            )}
          </li>
        ))}
      </ul>
      {hov && hov.src ? <img className="lv-img" src={hov.src} alt="" style={{ left: hov.x + 28, top: hov.y - 70 }} /> : null}
    </div>
  );
}

// Timeline: an arc of titles; wheel / drag / arrow keys move along it, the active cover floats in the middle.
export function TimelineView({ entries, onSelect }: { entries: VEntry[]; onSelect?: (e: VEntry) => void }) {
  const router = useRouter();
  const [a, setA] = useState(0);
  const n = entries.length;
  const aRef = useRef(0);
  const acc = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  useEffect(() => { aRef.current = a; }, [a]);
  const go = useCallback((d: number) => setA((v) => Math.max(0, Math.min(n - 1, v + d))), [n]);
  useEffect(() => {
    const el = stage.current; if (!el) return;
    const w = (ev: WheelEvent) => {
      const dir = Math.sign(ev.deltaY); if (!dir) return;
      const can = dir > 0 ? aRef.current < n - 1 : aRef.current > 0;
      if (!can) return;   // at either end the page scrolls on as usual
      ev.preventDefault(); ev.stopPropagation();
      acc.current += ev.deltaY;
      if (Math.abs(acc.current) > 36) { go(Math.sign(acc.current) * Math.min(4, Math.floor(Math.abs(acc.current) / 36))); acc.current = 0; }
    };
    el.addEventListener("wheel", w, { passive: false });
    return () => el.removeEventListener("wheel", w);
  }, [go, n]);
  const cur = entries[a];
  return (
    <div className="tl" data-lenis-prevent ref={stage} tabIndex={0} aria-label="Timeline"
      onKeyDown={(ev) => { if (ev.key === "ArrowDown" || ev.key === "ArrowRight") { ev.preventDefault(); go(1); } else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") { ev.preventDefault(); go(-1); } else if (ev.key === "Enter" && cur) { if (cur.href) router.push(cur.href); else onSelect?.(cur); } }}
      onPointerDown={(ev) => { drag.current = ev.clientY; }}
      onPointerMove={(ev) => { if (drag.current === null) return; const dy = ev.clientY - drag.current; if (Math.abs(dy) > 28) { go(dy < 0 ? 1 : -1); drag.current = ev.clientY; } }}
      onPointerUp={() => { drag.current = null; }} onPointerLeave={() => { drag.current = null; }}>
      <div className="tl-ring" aria-hidden="true" />
      {cur ? <img key={cur.id} className="tl-img" src={cur.cover} alt="" /> : null}
      {entries.map((e, i) => {
        const d = i - a; if (Math.abs(d) > 13) return null;
        const on = d === 0;
        return (
          <button key={e.id} type="button" className="tl-item" data-on={on ? "1" : "0"} tabIndex={-1}
            style={{ ["--a" as string]: `${d * 7}deg`, opacity: on ? 1 : Math.max(0.06, 0.6 - Math.abs(d) * 0.045) }}
            onClick={() => (on ? (e.href ? router.push(e.href) : onSelect?.(e)) : setA(i))}>
            <span className="tl-dot" />
            <span className="tl-lab"><span className="tl-name">{e.title}</span>{e.year ? <span className="tl-year">{e.year}</span> : null}</span>
          </button>
        );
      })}
    </div>
  );
}

export const VIEW_CSS = `
.acc-close{bottom:84px !important}
.vw-pill{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:60;display:flex;gap:20px;padding:15px 20px;background:#fff;border-radius:0;box-shadow:0 0 0 1px rgba(0,0,0,.3),0 2px 10px rgba(0,0,0,.06);opacity:0;pointer-events:none;transition:opacity .25s}
.vw-pill[data-show="true"]{opacity:1;pointer-events:auto}html:not([data-ss-tab="songs"]) .vw-pill[data-kind="songs"],html:not([data-ss-tab="info"]) .vw-pill[data-kind="info"]{display:none}
html[data-home] .vw-pill{bottom:4.9rem}
.vw-pill button{all:unset;white-space:nowrap;cursor:pointer;font:500 12px/1 var(--font-inter),"Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:.32px;text-transform:uppercase;color:rgba(0,0,0,.3);transition:color .2s}
.vw-pill button:hover{color:rgba(0,0,0,.6)}
.vw-pill button[aria-pressed="true"]{color:#000}
.vw-pill button:focus-visible{outline:1px solid #000;outline-offset:4px}.vw-pill .vw-sep{width:1px;align-self:stretch;background:rgba(0,0,0,.15)}.vw-lang{position:relative;display:flex;align-items:center}.vw-lang-list{position:absolute;bottom:calc(100% + 26px);left:-20px;display:grid;grid-template-columns:repeat(2,auto);gap:12px 22px;padding:16px 20px;background:#fff;border-radius:0;box-shadow:0 0 0 1px rgba(0,0,0,.3),0 2px 10px rgba(0,0,0,.06)}.vw-lang-list button[aria-current="true"]{color:#000}
.lv{width:min(800px,100%);margin:0 auto;padding:1.5rem 0 4rem;text-align:left}
.lv ul{list-style:none;margin:0;padding:0}
.lv-row{display:grid;grid-template-columns:1fr auto 3.5rem;gap:1rem;align-items:baseline;padding:.55rem 0;border-bottom:1px solid rgba(0,0,0,.07);color:#000;text-decoration:none;font:600 1.05rem/1.25 var(--font-inter),"Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:.01em;text-transform:uppercase;transition:color .15s}
.lv:hover .lv-row{color:rgba(0,0,0,.28)}
.lv .lv-row:hover{color:#000}
.lv-k,.lv-y{font-weight:500;font-size:.75rem;letter-spacing:.32px;color:rgba(0,0,0,.35);text-align:right}
.lv-img{position:fixed;width:130px;height:130px;object-fit:cover;pointer-events:none;z-index:70;box-shadow:0 6px 24px rgba(0,0,0,.18)}
.tl{--R:min(290px,36vw);position:relative;width:min(800px,100%);height:calc(var(--R)*2 + 80px);margin:0 auto 4rem;outline:none;touch-action:none;user-select:none;overflow:hidden}
.tl-ring{position:absolute;left:calc(34% - var(--R));top:calc(50% - var(--R));width:calc(var(--R)*2);height:calc(var(--R)*2);border-radius:50%;border:1px solid rgba(0,0,0,.1);-webkit-mask-image:linear-gradient(to right,transparent 55%,#000 98%);mask-image:linear-gradient(to right,transparent 55%,#000 98%)}
.tl-img{position:absolute;left:34%;top:50%;width:min(170px,22vw);height:min(170px,22vw);object-fit:cover;transform:translate(-50%,-50%);box-shadow:0 8px 28px rgba(0,0,0,.15)}
.tl-item{all:unset;box-sizing:border-box;position:absolute;left:34%;top:50%;cursor:pointer;transform-origin:0 0;transform:rotate(var(--a)) translateX(var(--R));transition:transform .5s cubic-bezier(.2,.7,.2,1),opacity .35s;color:rgba(0,0,0,.45)}
.tl-item[data-on="1"]{color:#000}
.tl-dot{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:rgba(0,0,0,.16)}
.tl-item[data-on="1"] .tl-dot{background:#000}
.tl-lab{position:absolute;left:14px;top:-10px;display:flex;flex-direction:column;white-space:nowrap;font:600 .8rem/1.2 var(--font-inter),"Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:.01em;text-transform:uppercase}
.tl-name{max-width:min(220px,26vw);overflow:hidden;text-overflow:ellipsis}
.tl-year{font-weight:500;font-size:.7rem;opacity:.7}
@media (max-width:640px){.lv-row{font-size:.9rem;grid-template-columns:1fr 3rem}.lv-k{display:none}.tl-lab{font-size:.62rem}.tl-year{font-size:.56rem}.vw-pill{gap:12px;padding:0 14px;height:44px;box-sizing:border-box;align-items:center;max-width:calc(100vw - 2rem);right:auto !important;transform:none !important;left:1rem !important;bottom:max(1rem,calc(env(safe-area-inset-bottom,0px) + .75rem)) !important}html[data-music-open] .vw-pill{bottom:calc(104px + 1rem) !important}.vw-pill button{font-size:11px;letter-spacing:.2px}}
`;

export const VIEW_LABELS: Record<string, Record<string, string>> = {
  en: { group: "View", list: "list", spectrum: "spectrum", timeline: "timeline" },
  de: { group: "Ansicht", list: "Liste", spectrum: "Spektrum", timeline: "Zeitleiste" },
  es: { group: "Vista", list: "lista", spectrum: "espectro", timeline: "cronología" },
  sv: { group: "Vy", list: "lista", spectrum: "spektrum", timeline: "tidslinje" },
  fi: { group: "Näkymä", list: "luettelo", spectrum: "spektri", timeline: "aikajana" },
  it: { group: "Vista", list: "elenco", spectrum: "spettro", timeline: "cronologia" },
  fr: { group: "Vue", list: "liste", spectrum: "spectre", timeline: "chronologie" },
  pt: { group: "Vista", list: "lista", spectrum: "espectro", timeline: "cronologia" },
};

export function ViewPill({ view, setView, show, views = ["list", "spectrum", "timeline"] }: { view: View; setView: (v: View) => void; show: boolean; views?: View[] }) {
  const [m, setM] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setM(true); }, []);
  const pathname = usePathname();
  const router = useRouter();
  const [langOpen, setLangOpen] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!langOpen) return;
    const off = (e: MouseEvent) => { if (pillRef.current && !pillRef.current.contains(e.target as Node)) setLangOpen(false); };
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, [langOpen]);
  const curLoc = LOCALES.find(({ code }) => pathname === `/${code}` || pathname.startsWith(`/${code}/`))?.code ?? DEFAULT_LOCALE;
  const lang = curLoc;   // from the URL, so the labels follow a language switch (document.lang does not update on client navigation)
  function switchLocale(next: string) {
    setLangOpen(false);
    if (next === curLoc) return;
    const base = curLoc === pathname.split("/")[1] ? (pathname.slice(curLoc.length + 1) || "/") : pathname;
    const target = next === DEFAULT_LOCALE ? base : `/${next}${base === "/" ? "" : base}`;
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    document.documentElement.lang = next;   // the root layout does not re-render on client navigation
    router.push(target);
  }
  if (!m) return null;
  return createPortal(
    <div ref={pillRef} className="vw-pill" data-kind={views.length > 2 ? "songs" : "info"} data-show={show ? "true" : "false"} role="group" aria-label={VIEW_LABELS[lang]?.group ?? "View"}>
      <div className="vw-lang">
        <button type="button" tabIndex={show ? 0 : -1} aria-haspopup="listbox" aria-expanded={langOpen} aria-label="Language" onClick={() => setLangOpen((o) => !o)}>{curLoc} ▾</button>
        {langOpen && (
          <div className="vw-lang-list" role="listbox" aria-label="Language">
            {LOCALES.map(({ code, name }) => (
              <button key={code} type="button" role="option" lang={code} aria-selected={code === curLoc} aria-current={code === curLoc ? "true" : undefined} onClick={() => switchLocale(code)}>{name}</button>
            ))}
          </div>
        )}
      </div>
      <span className="vw-sep" aria-hidden="true" />
      {views.map((v) => (
        <button key={v} type="button" aria-pressed={view === v} tabIndex={show ? 0 : -1} onClick={() => setView(v)}>{VIEW_LABELS[lang]?.[v] ?? v}</button>
      ))}
    </div>,
    document.body
  );
}

export default function AlbumAccordion({ label, allLabel, closeLabel, groups, active = true }: { label: string; allLabel: string; closeLabel: string; groups: AccGroup[]; active?: boolean }) {
  const [open, setOpen] = useState(true);
  const [playing, setPlaying] = useState<string | null>(null);
  const [cols, setCols] = useState(5);
  const [view, setView] = useState<View>("spectrum");
  // the bar on the Concerts / Storytelling tabs (InnerLangBox) asks for a view here; SongsStories switches to the Songs tab
  useEffect(() => { const h = (e: Event) => { const v = (e as CustomEvent<{ view?: View }>).detail?.view; if (v === "list" || v === "spectrum" || v === "timeline") { setView(v); setPlaying(null); } }; window.addEventListener("ss-view", h); return () => window.removeEventListener("ss-view", h); }, []);
  const [rootIn, setRootIn] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!playing) return; const k = (ev: KeyboardEvent) => { if (ev.key === "Escape") setPlaying(null); }; window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [playing]);   // id of the release whose Spotify preview is open in place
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
  useEffect(() => { const el = rootRef.current; if (!el) return; const io = new IntersectionObserver(([e]) => setRootIn(e.isIntersecting), { threshold: 0 }); io.observe(el); return () => io.disconnect(); }, []);

  const ROWS = 6;   // rows shown while collapsed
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
      <style>{VIEW_CSS}</style>
      {view === "list" ? <ListView entries={entries} /> : null}
      {view === "timeline" ? <TimelineView entries={entries} /> : null}
      <div id={panelId} className="acc-wall" role="region" aria-label={label} style={view !== "spectrum" ? { display: "none" } : undefined}>
        <div className="acc-clip" ref={clipRef} style={open ? (full ? { height: full } : undefined) : (pv !== null ? { height: pv } : undefined)}>
          <div className="acc-inner" ref={innerRef}>
            <div className="acc-grid" ref={gridRef}>
              {entries.map((e, idx) => {
                const pi = playing ? entries.findIndex((x) => x.id === playing) : -1;
                const rowEnd = pi >= 0 && idx === Math.min(entries.length - 1, (Math.floor(pi / cols) + 1) * cols - 1);
                const pe = pi >= 0 ? entries[pi] : null;
                return (
                  <Fragment key={e.id}>
                    <Link href={e.href} className="acc-item" data-year={e.year} data-first={e.firstOfYear ? "1" : "0"} data-playing={playing === e.id ? "1" : "0"}
                      onClick={(ev) => {
                        if (!e.spotifyUrl || (ev.target as HTMLElement).closest(".acc-title")) return;   // title still opens the page
                        ev.preventDefault();
                        const g = gridRef.current;
                        if (g) setCols(Math.max(1, getComputedStyle(g).gridTemplateColumns.split(" ").length));
                        setPlaying((cur) => (cur === e.id ? null : e.id));
                      }}>
                      <span className="acc-cover-wrap" style={{ position: "relative", display: "block" }}>
                        <img src={e.cover} alt="" width={112} height={112} loading="lazy" className="acc-cover" />
                        {e.spotifyUrl ? <span className="acc-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span> : null}
                      </span>
                      <span className="acc-title">{e.title}</span>
                      {e.meta ? <span className="acc-meta">{e.meta}</span> : null}
                      {e.year ? <span className="acc-meta acc-yr">{e.year}</span> : null}
                    </Link>
                    {rowEnd && pe && pe.spotifyUrl ? (
                      <div className="acc-panel" key={`${pe.id}-panel`}>
                        {USE_OWN_PLAYER && pe.audioUrl ? <OwnPlayer src={pe.audioUrl} title={pe.title} cover={pe.cover} /> : (
                          <div className="acc-player-box" style={{ position: "relative", overflow: "hidden", width: "min(440px, 100%)", height: 152 }}>
                            <SpotifyPlayer url={pe.spotifyUrl} title={pe.title} />
                          </div>
                        )}
                        <span className="acc-info-line">{pe.kind}{pe.year ? ` · ${pe.year}` : ""}</span>
                        <span className="acc-info-links">
                          <Link href={pe.href} className="acc-info-a">Song page</Link>
                          <a href={pe.spotifyUrl} target="_blank" rel="noopener" className="acc-info-a">Spotify</a>
                          {pe.tidalUrl ? <a href={pe.tidalUrl} target="_blank" rel="noopener" className="acc-info-a">Tidal</a> : null}
                          <button type="button" className="acc-info-a acc-info-close" onClick={() => setPlaying(null)}>Close</button>
                        </span>
                      </div>
                    ) : null}
                  </Fragment>
                );
              })}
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
      <ViewPill view={view} setView={(v) => { setView(v); setPlaying(null); }} show={rootIn && active} />
    </div>
  );
}
