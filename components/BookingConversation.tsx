"use client";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { BookCopy } from "@/components/BookingForm";
import { CONCERT_FORMATS } from "@/data/concertFormats";
import { useUI } from "@/components/UIProvider";

/* PREVIEW (not on staging): the request section in the concierge style: big serif heading, one light line, the same pill toggle,
   ONE large rounded field with a send arrow, chips under it; name / email / details slide in as a second step.
   Same mailto behaviour and #live-performance / #custom-song hash behaviour as BookingForm. Strings: dictionaries ui.booking. */
type Tab = "concert" | "story" | "song" | "sync";
const TABS: Tab[] = ["concert", "story", "song", "sync"];
const CONCERT_NAMES = CONCERT_FORMATS.map((f) => f.name);
const TO = "erik@eriksjoholm.com";
const PIECES = ["GLENN", "The Donkey's Jaw", "Freedombird", "Fox Fire", "Myths Unplugged", "The Whistler of Dreams", "Only You", "By The Touch Of A Lucky Coin"];
const PIECE_SLUGS: Record<string, string> = {   // #book-storytelling-<slug> (from the show pages, data/shows.ts) → name in PIECES
  glenn: "GLENN", donkey: "The Donkey's Jaw", freedombird: "Freedombird", fox: "Fox Fire", myths: "Myths Unplugged",
  whistler: "The Whistler of Dreams", onlyyou: "Only You", luck: "By The Touch Of A Lucky Coin",
};
const PICK_EVENT = "book:pick";
const TYPE_EVENT = "book:type";   // fired by the landing concierge tabs (components/SongsStories.tsx): detail "concert" | "story"
// Sheet strings (sub, placeholders, step 2, tab labels ...) come from dictionaries ui.booking (via useUI)

export default function BookingConversation({ c, heading, extras }: { c: BookCopy; heading: string; extras?: Partial<Record<Tab, React.ReactNode>> }) {
  const UI = useUI();
  const NEW = UI.booking;
  const concertUi = useRef(UI.concerts);   // read once on mount for the ?concept= / ?guests= / ?feel= prefill
  const r = c.req;
  const [tab, setTab] = useState<Tab>("concert");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dismissed = useRef(false);   // the person closed step 2: typing alone does not reopen it (a chip, the arrow or a show pick does)
  const [err, setErr] = useState(false);
  const [piece, setPiece] = useState(c.unsure);   // storytelling show
  const [fmt, setFmt] = useState(c.unsure);       // concert format
  const [evt, setEvt] = useState("");
  const [occ, setOcc] = useState("");
  const [proj, setProj] = useState("");           // sync licence: what it is for
  const uid = useId();
  const btns = useRef<Record<Tab, HTMLButtonElement | null>>({ concert: null, story: null, song: null, sync: null });
  const bigRef = useRef<HTMLTextAreaElement | null>(null);
  const bigSong = useRef<HTMLTextAreaElement | null>(null);
  const bigSync = useRef<HTMLTextAreaElement | null>(null);
  const live = tab === "concert" || tab === "story";   // moment/concert and storytelling show share the event fields; custom song and sync licence have their own
  const isSync = tab === "sync";
  const tabLabel = (t: Tab) => (t === "concert" ? NEW.tabConcert : t === "story" ? NEW.tabStory : t === "song" ? r.tabSong : NEW.tabSync);
  const isStory = tab === "story";
  const typeLabel = tabLabel(tab);
  const choose = (t: Tab, focus = false) => { setTab(t); setErr(false); if (focus) requestAnimationFrame(() => btns.current[t]?.focus()); };

  /* Scroll reveal: handled by components/ScrollReveal.tsx (two-way, scroll-linked), the same as the rest of the page. */

  useEffect(() => {
    const on = (e: Event) => { const v = (e as CustomEvent<string>).detail; if (PIECES.includes(v)) { setPiece(v); setTab("story"); dismissed.current = false; setOpen(true); } };
    window.addEventListener(PICK_EVENT, on);
    return () => window.removeEventListener(PICK_EVENT, on);
  }, []);

  useEffect(() => {
    const show = (t: Tab, focus: boolean) => {
      setTab(t);
     
      const go = (force: boolean) => {
        const el = document.getElementById("shows-heading");   // scroll to the heading so heading + toggle + field are all in view
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        if (!force && top > -120 && top < 320) return;   // already there (retries after late layout shifts when arriving from another page)
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
        if (lenis && !calm) lenis.scrollTo(el, { duration: 1.0, offset: -40 }); else el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      };
      requestAnimationFrame(() => {
        go(true);
        setTimeout(() => go(false), 1400); setTimeout(() => go(false), 2800);
        if (focus) requestAnimationFrame(() => (t === "song" ? bigSong.current : t === "sync" ? bigSync.current : bigRef.current)?.focus({ preventScroll: true }));
      });
    };
    const fromHash = (focus: boolean) => {
      const h = window.location.hash;
      const fm = CONCERT_FORMATS.find((f) => h === `#book-concert-${f.id}`);   // #book-concert-troubadour / -duo / -trio / -band: concert type + that format preselected
      const sp = h.startsWith("#book-storytelling-") ? PIECE_SLUGS[h.slice("#book-storytelling-".length)] : undefined;   // #book-storytelling-myths etc.: story type + that show preselected
      const t: Tab | null = fm ? "concert" : sp ? "story" : h === "#custom-song" ? "song" : h === "#sync-license" || h === "#sync" ? "sync" : h === "#live-performance" || h === "#book-concert" ? "concert" : h === "#book-storytelling" ? "story" : null;
      if (!t) return;
      if (fm) { setFmt(fm.name); dismissed.current = false; setOpen(true); }   // open the details so the chosen format is visible
      if (sp) { setPiece(sp); dismissed.current = false; setOpen(true); }   // same for the chosen show
      show(t, focus);
    };
    const onHash = () => fromHash(true);
    /* Prefill from the Concerts page: ?concept=<baptism|wedding-ceremony|farewell|milestone|walkabout|christmas|valentines|livingroom|garden|wedding|company|other>, ?format=<troubadour|duo|trio|band>, ?guests=<small|mid|large>, ?feel=<quiet|singalong|dancing>.
       The message starts with a summary such as "Duo, Christmas concert" and a second line with guests and feel; the format select is preselected by the #book-concert-<format> hash (and here). */
    const q = new URLSearchParams(window.location.search);
    const cid = q.get("concept") ?? "";
    const cn = (concertUi.current.moments as Record<string, { name?: string } | undefined> | undefined)?.[cid]?.name   // moments: baptism, wedding-ceremony, farewell, milestone
      ?? (concertUi.current.concepts as Record<string, { name?: string } | undefined> | undefined)?.[cid]?.name;   // concerts, and the older ids (company, other)
    const gl = (concertUi.current.guests as Record<string, string> | undefined)?.[q.get("guests") ?? ""];
    const fl = (concertUi.current.feel as Record<string, string> | undefined)?.[q.get("feel") ?? ""];
    const fq = CONCERT_FORMATS.find((f) => f.id === q.get("format"));
    if (cn || fq || gl || fl) {
      const summary = [fq ? fq.name.replace(/^Erik Sjøholm\s+/, "") : "", cn ?? ""].filter(Boolean).join(", ");
      const extra = [gl, fl].filter(Boolean).join(" \u00b7 ");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- mount state set from the URL
      setTab("concert"); if (fq) setFmt(fq.name);
      if (bigRef.current && !bigRef.current.value) bigRef.current.value = `${[summary, extra].filter(Boolean).join("\n")}\n`;
      dismissed.current = false; setOpen(true);
    }
    fromHash(false);
    // Landing concierge tabs and their deep links (#concerts, #stories) only preselect the type here; they scroll to the concierge, not to this form.
    const h0 = window.location.hash;
    if (h0 === "#concerts") setTab("concert"); else if (h0 === "#stories" || h0 === "#shows") setTab("story");
    const onType = (e: Event) => { const v = (e as CustomEvent<string>).detail; if (v === "concert" || v === "story") setTab(v); };
    window.addEventListener("hashchange", onHash);
    window.addEventListener(TYPE_EVENT, onType);
    return () => { window.removeEventListener("hashchange", onHash); window.removeEventListener(TYPE_EVENT, onType); };
  }, []);

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    let n: Tab | null = null;
    const i = TABS.indexOf(tab);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = TABS[(i + 1) % TABS.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = TABS[(i + TABS.length - 1) % TABS.length];
    else if (e.key === "Home") n = "concert"; else if (e.key === "End") n = "sync";
    if (n) { e.preventDefault(); choose(n, true); }
  }

  const closeDetails = () => {
    dismissed.current = true;
    setOpen(false);
    requestAnimationFrame(() => (live ? bigRef.current : isSync ? bigSync.current : bigSong.current)?.focus({ preventScroll: true }));
  };
  const reveal = (focusName = false) => {
    dismissed.current = false;
    setOpen(true);
    if (focusName) setTimeout(() => (document.getElementById(live ? "bk-name" : isSync ? "bk-y-name" : "bk-s-name") as HTMLElement | null)?.focus({ preventScroll: false }), 380);
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!open) { reveal(true); return; }
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    let subject: string; let body: string;
    if (live) {
      if (!get("name") || !get("email")) { setErr(true); return; }
      subject = `${c.subject}: ${get("name")}`;
      body = [`${r.typeHead}: ${typeLabel}`, `${NEW.format} ${get("piece")}`, "", `${c.name}: ${get("name")}`, `${c.org}: ${get("org")}`, `${c.email}: ${get("email")}`, evt ? `${c.eventLabel} ${evt}` : "", `${c.when} ${get("when")}`, "", `${c.about}`, get("about")].join("\n");
    } else if (isSync) {
      if (!get("y_name") || !get("y_email")) { setErr(true); return; }
      subject = `${NEW.syncSubject}: ${get("y_name")}`;
      body = [`${r.typeHead}: ${typeLabel}`, "", `${c.name}: ${get("y_name")}`, `${c.org}: ${get("y_org")}`, `${c.email}: ${get("y_email")}`, `${NEW.syncProject} ${proj}`, `${NEW.syncSong}: ${get("y_song")}`, `${NEW.syncWhen}: ${get("y_when")}`, "", get("sync_about")].join("\n");
    } else {
      if (!get("s_name") || !get("s_email")) { setErr(true); return; }
      subject = `${r.songSubject}: ${get("s_name")}`;
      body = [`${r.typeHead}: ${typeLabel}`, "", `${c.name}: ${get("s_name")}`, `${c.email}: ${get("s_email")}`, `${r.occasion} ${occ}`, `${r.forWhom} ${get("forWhom")}`, `${r.lang} ${get("lang")}`, `${r.needBy} ${get("needBy")}`, "", `${r.story}`, get("story"), "", `${r.extra}`, get("extra")].join("\n");
    }
    setErr(false);
    // eslint-disable-next-line react-hooks/immutability -- intentional browser API write (location / local timer variable), not React state
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const chips = live ? [...c.chips, NEW.other] : isSync ? (NEW.syncProjects as string[]) : r.occasions;   // live: the 7 audience types + "Something else" = 8, two rows of four
  const cur = live ? evt : isSync ? proj : occ;
  const setCur = (v: string) => { if (live) setEvt(cur === v ? "" : v); else if (isSync) setProj(cur === v ? "" : v); else setOcc(cur === v ? "" : v); if (cur !== v) reveal(false); };

  return (
    <div ref={rootRef} className={`w-full mx-auto bkc`} style={{ paddingTop: "clamp(4rem, 9svh, 6rem)", paddingBottom: "2rem" }}>
      <div className="bkc-head">
      <h2 id="shows-heading" className="bkc-rv concierge-heading has-sub home-title font-[family-name:var(--font-cormorant)] font-light text-center" style={{ ["--i" as string]: 0, fontSize: "clamp(1.65rem, 3.8vw, 2rem)", lineHeight: 1.65, letterSpacing: "0.02em", marginBottom: "0", position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>{heading}</h2>
      <div className="ss-tabs bkc-rv" style={{ ["--i" as string]: 2 }} role="tablist" aria-label={r.tabsLabel} onKeyDown={onKey}>
        {TABS.map((t) => (
          <button key={t} ref={(el) => { btns.current[t] = el; }} type="button" role="tab" id={`${uid}-${t}`} aria-selected={tab === t} tabIndex={tab === t ? 0 : -1} className="ss-tab" onClick={() => choose(t)}>{tabLabel(t)}</button>
        ))}
      </div>
      </div>
      <form id="bk-form" className="relative concierge-form bkc-form" onSubmit={onSubmit} noValidate>
        <div className="bkc-big bkc-rv" style={{ ["--i" as string]: 3 }}>
          <textarea ref={bigRef} name="about" hidden={!live} className="concierge-input bkc-ta" rows={3} placeholder={isStory ? NEW.phStory : NEW.phLive} aria-label={c.about} onInput={(e) => { if (e.currentTarget.value && !open && !dismissed.current) setOpen(true); }} />
          <textarea ref={bigSync} name="sync_about" hidden={!isSync} className="concierge-input bkc-ta" rows={3} placeholder={NEW.phSync} aria-label={NEW.phSync} onInput={(e) => { if (e.currentTarget.value && !open && !dismissed.current) setOpen(true); }} />
          <textarea ref={bigSong} name="story" hidden={live || isSync} className="concierge-input bkc-ta" rows={3} placeholder={NEW.phSong} aria-label={r.story} onInput={(e) => { if (e.currentTarget.value && !open && !dismissed.current) setOpen(true); }} />
          {!open && (
            <button type="button" aria-label={NEW.next} aria-expanded={open} aria-controls={`${uid}-more`} className="concierge-btn absolute right-4 bottom-4" onClick={() => reveal(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
            </button>
          )}
        </div>
        <div className="bkc-pick bkc-rv" style={{ ["--i" as string]: 4 }}>
          <select className="bkc-select" aria-label={live ? c.eventLabel : isSync ? NEW.syncProject : r.occasion} value={cur} onChange={(e) => { const v = e.target.value; if (live) setEvt(v); else if (isSync) setProj(v); else setOcc(v); if (v) reveal(false); }}>
            <option value="">{live ? c.eventLabel : isSync ? NEW.syncProject : r.occasion}</option>
            {chips.map((x) => <option key={x} value={x}>{x}</option>)}
          </select>
        </div>
        <div className="bkc-stephead">
          <button type="button" className="bkc-close" aria-expanded={open} aria-controls={`${uid}-more`} onClick={() => (open ? closeDetails() : reveal(true))}>
            {open ? NEW.hide : NEW.show}
            {!open && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>}
          </button>
        </div>
        <div className="bkc-more" data-open={open} aria-hidden={!open}>
          <div id={`${uid}-more`} className="bkc-more-in bk-form bkc-details" inert={!open} onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); closeDetails(); } }}>
            <div className="bk-grid bkc-grid" hidden={!live}>
              <div className="bk-f"><label htmlFor="bk-name">{c.name}</label><input id="bk-name" name="name" autoComplete="name" placeholder={c.namePh} required /></div>
              <div className="bk-f"><label htmlFor="bk-email">{c.email}</label><input id="bk-email" name="email" type="email" autoComplete="email" placeholder={c.emailPh} required /></div>
              <div className="bk-f"><label htmlFor="bk-org">{c.org}</label><input id="bk-org" name="org" autoComplete="organization" placeholder={c.orgPh} /></div>
              <div className="bk-f"><label htmlFor="bk-when">{c.when}</label><input id="bk-when" name="when" placeholder={c.whenPh} /></div>
              <div className="bk-f bk-f--full"><label htmlFor="bk-piece">{NEW.format}</label>
                <select id="bk-piece" name="piece" value={isStory ? piece : fmt} onChange={(e) => (isStory ? setPiece(e.target.value) : setFmt(e.target.value))}><option>{c.unsure}</option>{(isStory ? PIECES : CONCERT_NAMES).map((p) => <option key={p}>{p}</option>)}</select></div>
            </div>
            <div className="bk-grid bkc-grid" hidden={!isSync}>
              <div className="bk-f"><label htmlFor="bk-y-name">{c.name}</label><input id="bk-y-name" name="y_name" autoComplete="name" placeholder={c.namePh} required /></div>
              <div className="bk-f"><label htmlFor="bk-y-email">{c.email}</label><input id="bk-y-email" name="y_email" type="email" autoComplete="email" placeholder={c.emailPh} required /></div>
              <div className="bk-f"><label htmlFor="bk-y-org">{c.org}</label><input id="bk-y-org" name="y_org" autoComplete="organization" placeholder={c.orgPh} /></div>
              <div className="bk-f"><label htmlFor="bk-y-song">{NEW.syncSong}</label><input id="bk-y-song" name="y_song" placeholder={NEW.syncSongPh} /></div>
              <div className="bk-f bk-f--full"><label htmlFor="bk-y-when">{NEW.syncWhen}</label><input id="bk-y-when" name="y_when" placeholder={NEW.syncWhenPh} /></div>
            </div>
            <div className="bk-grid bkc-grid" hidden={live || isSync}>
              <div className="bk-f"><label htmlFor="bk-s-name">{c.name}</label><input id="bk-s-name" name="s_name" autoComplete="name" placeholder={c.namePh} required /></div>
              <div className="bk-f"><label htmlFor="bk-s-email">{c.email}</label><input id="bk-s-email" name="s_email" type="email" autoComplete="email" placeholder={c.emailPh} required /></div>
              <div className="bk-f"><label htmlFor="bk-for">{r.forWhom}</label><input id="bk-for" name="forWhom" placeholder={r.forWhomPh} /></div>
              <div className="bk-f"><label htmlFor="bk-need">{r.needBy}</label><input id="bk-need" name="needBy" placeholder={r.needByPh} /></div>
              <div className="bk-f"><label htmlFor="bk-lang">{r.lang}</label>
                <select id="bk-lang" name="lang" defaultValue=""><option value="">{r.langPh}</option>{[...r.langs, r.langOther].map((x) => <option key={x}>{x}</option>)}</select></div>
              <div className="bk-f"><label htmlFor="bk-extra">{r.extra}</label><input id="bk-extra" name="extra" placeholder={r.extraPh} /></div>
            </div>
            {err && <p className="bk-err" role="alert">{c.error}</p>}
            <button type="submit" className="ts-btn ts-btn--solid">{c.submit}</button>
            <p className="bk-hint">{c.hint}</p>
          </div>
        </div>
      </form>
      {extras?.[tab] ? <div className="bkc-extra" style={{ marginTop: "2rem" }}>{extras[tab]}</div> : null}
      <style>{`
/* responsive (2026-12-05): the segmented toggles never exceed the column on phones */
@media (max-width:640px){
.ss-tabs{max-width:100%}
.ss-tabs .ss-tab{min-width:0;flex:1 1 auto;padding:0 .8rem;letter-spacing:.06em;white-space:nowrap}
.ss-tabs.ss-tabs-eq{grid-auto-columns:minmax(0,auto);width:fit-content}
.ss-tabs.ss-tabs-eq .ss-tab::after{display:none}
}
@media (max-width:380px){.ss-tabs .ss-tab{padding:0 .55rem;letter-spacing:.03em}}
@media (max-width:640px){html[data-theme][data-home] h2.concierge-heading.concierge-heading{white-space:normal !important;text-wrap:balance;overflow-wrap:break-word}}
        @media (min-width:700px){.bkc-sub{white-space:nowrap}}
        .bkc-head{width:100%;max-width:100%;margin:0 auto}
        .bkc-head .ss-tabs{width:100%;box-sizing:border-box;display:flex;justify-content:space-between}
        .bkc-head .ss-tabs .ss-tab{flex:0 0 auto;padding:0 0 .5rem !important;min-width:0 !important;font-size:1.15rem;font-weight:600;letter-spacing:.01em;white-space:nowrap}
        /* 2026-12-09 QA: a placeholder longer than its field ends in an ellipsis instead of being cut mid-letter */
        .bkc input{text-overflow:ellipsis}
        /* sharp corners (Erik, 2026-12-07) */
        .bkc .ss-tabs,.bkc .ss-tabs *,.bkc .ss-tabs *::before,.bkc .ss-tabs *::after,.bkc .ss-tabs::before,.bkc .ss-tabs::after,.bkc textarea,.bkc input,.bkc select,.bkc .ts-btn,.bkc .bkc-ta,.bkc .bkc-select,.bkc .concierge-input,.bkc .concierge-btn{border-radius:0 !important}
        /* no box around the type selector: plain text tabs with an underline, like Music / Moments / Storytelling (Erik, 2026-12-07) */
        .bkc-head .ss-tabs{border:0 !important;background:none !important;box-shadow:none !important;padding:0 !important}
        .bkc-head .ss-tabs .ss-tab{background:none !important;color:#9A958A !important;border-bottom:2px solid transparent !important;min-height:44px}
        .bkc-head .ss-tabs .ss-tab:hover{color:#000 !important}
        .bkc-head .ss-tabs .ss-tab[aria-selected="true"]{background:none !important;color:#000 !important;border-bottom-color:#000 !important}
        @media (max-width:640px){.bkc-head .ss-tabs{flex-wrap:wrap;justify-content:flex-start;column-gap:1.4rem;row-gap:.2rem}.bkc-head .ss-tabs .ss-tab{font-size:.95rem}}   /* phones: four tabs wrap to two rows instead of colliding */
        .bkc-pick{margin-top:.9rem}
        .bkc-select{display:block;width:100%;height:3.4rem;padding:0 3rem 0 1.5rem;border:1px solid rgba(110,83,22,.35);border-radius:999px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%236E5316' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E") no-repeat right 1.4rem center;appearance:none;-webkit-appearance:none;cursor:pointer;font-family:var(--font-inter);font-size:.8rem;letter-spacing:.16em;text-transform:uppercase;color:#6E5316;transition:border-color 180ms ease}
        .bkc-select:hover,.bkc-select:focus-visible{border-color:#6E5316;outline:none}
        .bkc-form{background:none !important;border:0 !important;box-shadow:none !important;padding:0 !important;border-radius:0 !important}
        .bkc-chips8{display:grid !important;grid-template-columns:repeat(4,minmax(0,1fr));gap:.6rem}
        .bkc-chips8 .conc-quick-btn{width:100%;padding:0 .6rem;white-space:nowrap}
        .bkc-chips8 .conc-quick-btn{height:auto;min-height:44px;line-height:1.2;padding-top:.45rem;padding-bottom:.45rem;overflow-wrap:anywhere;hyphens:auto}
        @media (max-width:700px){.bkc-chips8{grid-template-columns:repeat(2,minmax(0,1fr))}.bkc-chips8 .conc-quick-btn{white-space:normal;padding-left:.4rem;padding-right:.4rem}}
        .bkc-stephead{position:relative;margin-top:.5rem;min-height:2.75rem}.bkc-close{display:inline-flex;align-items:center;gap:.5rem}
        .bkc-close{position:absolute;right:0;top:50%;transform:translateY(-50%);background:none;border:0;padding:.5rem .25rem;min-height:44px;cursor:pointer;font-family:var(--font-inter);font-size:0.75rem;letter-spacing:.16em;text-transform:uppercase;color:#6E5316;transition:color 180ms ease}
        .bkc-close:hover{color:#1C1A17;text-decoration:underline;text-underline-offset:4px}
        .bkc-close:focus-visible{outline:2px solid #6E5316;outline-offset:3px}
        .bkc-big{position:relative}
        .bkc-ta{display:block;width:100%;min-height:8.5rem;resize:none;padding:1.15rem 3.4rem 1.15rem 1.35rem;font-size:1rem;line-height:1.55;letter-spacing:.02em;font-family:var(--font-inter);border-radius:1.4rem}
        .bkc-ta[hidden]{display:none}
        .bkc-more{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows 520ms ease,opacity 420ms ease 80ms;max-width:50rem;margin:0 auto}
        .bkc-more[data-open=true]{grid-template-rows:1fr;opacity:1}
        .bkc-more-in{overflow:hidden;min-height:0;padding-top:0}.bkc-details{background:none !important;box-shadow:none !important;outline:0 !important;border:0 !important;border-radius:0 !important;padding-left:0 !important;padding-right:0 !important;padding-bottom:0 !important}
        .bkc-more[data-open=true] .bkc-more-in{padding-top:.25rem}
        .bkc-step{margin:0 0 1.25rem !important;font-size:clamp(1rem,2vw,1.2rem) !important}
        .bkc-grid[hidden]{display:none}
        .bkc .bkc-details :is(input,select){display:block;box-sizing:border-box;width:100%;min-height:3rem;padding:.7rem 1rem;background-color:#fff !important;border:1px solid rgba(110,83,22,.45) !important;border-radius:0 !important;font-family:var(--font-inter);font-size:1rem;line-height:1.35;color:#1C1A17;box-shadow:none}
        .bkc .bkc-details select{padding-right:2.6rem}
        .bkc .bkc-details :is(input,select)::placeholder{color:#7d746a;opacity:1}
        .bkc .bkc-details :is(input,select):hover{border-color:rgba(110,83,22,.75) !important}
        .bkc .bkc-details :is(input,select):focus,.bkc .bkc-details :is(input,select):focus-visible{outline:none !important;border-color:#6E5316 !important;box-shadow:0 0 0 2px rgba(110,83,22,.22) !important}
        .bkc .bkc-details .bk-f label{margin-top:1.1rem}
        @media (prefers-reduced-motion:reduce){.bkc-more{transition:none}}
      `}</style>
    </div>
  );
}
