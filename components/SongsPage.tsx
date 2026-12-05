"use client";

import { useUI } from "@/components/UIProvider";
// Songs page: three equal offers (Listen / Custom song / License) over the catalogue. Panels open from the offer cards or from #custom-song / #license.
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import RevealSection from "@/components/RevealSection";
import type { LibraryEntry } from "@/lib/library";
import { HERO_BANNER_H } from '@/lib/layout';

type Offer = "listen" | "custom" | "license";
const SPOTIFY_ARTIST = "https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp";
const TIDAL_ARTIST = "https://tidal.com/artist/47687355";
const POSTER = "/images/songs/vinyl-poster.jpg";   // still from the vinyl clip: fallback + reduced motion
const VIDEO = "/videos/songs-vinyl.mp4";   // 9 s seamless loop (1 s crossfade) cut from Pexels clip 13087440, 1920 px, no audio
// DRAFT for Erik: public/images/songs/hero.jpg (festival photo) is kept on disk but no longer used; swap it back into the hero if the vinyl clip is not wanted

const CSS = `
html[data-theme="light"] .hero-title.sv2-title{top:calc(var(--banner-h) - 2rem);transform:translateY(-100%);font-size:clamp(3rem,8vw,5.5rem)!important}
.sv2-wrap{max-width:1100px;margin:0 auto;padding:0 1.5rem}
.sv2-link{font-family:var(--font-inter);font-size:0.75rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--color-ink-meta);text-decoration:none;border-bottom:1px solid rgba(var(--meta-rgb),.3);padding-bottom:2px;transition:color 200ms}
.sv2-link:hover{color:var(--accent-ink)}
.sv2-chip{font-family:var(--font-inter);font-size:0.75rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;background:none;border:0;border-bottom:1px solid transparent;padding:.35rem 0;color:var(--color-ink-meta);cursor:pointer;transition:color 200ms,border-color 200ms}
.sv2-chip:hover{color:var(--color-ink-primary)}
.sv2-chip:focus-visible,.sv2-tile:focus-visible,.sv2-btn:focus-visible,.sv2-offer:focus-visible,.amp-key:focus-visible,.amp-knob:focus-visible{outline:2px solid #C8922A;outline-offset:3px}
.sv2-cover{display:block;width:100%;aspect-ratio:1;object-fit:cover;border:0;outline:0;padding:0;background:#efe9de;border-radius:2px;box-shadow:0 1px 0 rgba(var(--fg-rgb),.06);transition:transform 260ms ease}
.sv2-newest{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3.5rem}
.sv2-new{display:grid;grid-template-columns:minmax(0,170px) 1fr;gap:1.6rem;align-items:center}
.sv2-h{font-family:var(--font-inter);font-size:0.75rem;letter-spacing:.3em;text-transform:uppercase;color:var(--color-ink-meta);margin:0 0 1.4rem;font-weight:500}
.sv2-block{padding-bottom:4.5rem}
.sv2-btn{display:inline-block;border:1px solid rgba(200,146,42,.45);color:var(--accent-ink);font-family:var(--font-inter);font-size:0.75rem;letter-spacing:.22em;text-transform:uppercase;padding:.8rem 1.6rem;text-decoration:none;transition:border-color 200ms,color 200ms}
.sv2-btn:hover{border-color:#C8922A;color:var(--color-ink-primary)}
.sv2-albums{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:1.1rem}
.sv2-tile{display:block;text-decoration:none;position:relative;color:inherit}
.sv2-album:hover .sv2-cover,.sv2-album:focus-visible .sv2-cover{transform:translateY(-3px)}
.sv2-album-title{font-family:var(--font-inter);font-size:0.75rem;line-height:1.35;margin-top:.7rem;color:var(--color-ink-body);transition:color 200ms;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sv2-album:hover .sv2-album-title{color:var(--accent-ink)}
.sv2-year{font-family:var(--font-inter);font-size:0.75rem;letter-spacing:.2em;text-transform:uppercase;color:var(--color-ink-meta);margin-top:.15rem}
.sv2-all-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.75rem}
.sv2-single:hover .sv2-cover,.sv2-single:focus-visible .sv2-cover{transform:translateY(-3px)}
.sv2-cap{position:absolute;left:0;right:0;bottom:0;padding:1.8rem .55rem .5rem;border-radius:0 0 2px 2px;background:linear-gradient(to top,rgba(13,11,9,.88),rgba(13,11,9,0));color:#f3ece0;font-family:var(--font-cormorant);font-size:.95rem;line-height:1.1;opacity:0;transition:opacity 220ms ease;pointer-events:none}
.sv2-single:hover .sv2-cap,.sv2-single:focus-visible .sv2-cap{opacity:1}
/* Amplifier front panel: the three offers are its source buttons. Original design in the language of Swiss pro audio (brushed aluminium, engraved labels, amber lamps, rotary selector, amber display). */
.amp{position:relative;display:grid;grid-template-columns:7rem minmax(0,1fr) 11.5rem;align-items:center;gap:1.5rem;margin-top:3rem;padding:1.35rem 1.75rem 1.25rem;border-radius:3px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0,rgba(255,255,255,.16) 1px,rgba(0,0,0,.02) 1px,rgba(0,0,0,.02) 3px),linear-gradient(180deg,#ece7dd 0%,#dcd6ca 50%,#cdc6b8 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -1px 0 rgba(60,45,20,.25),0 0 0 1px rgba(70,55,30,.28),0 22px 36px -18px rgba(40,28,10,.45)}
.amp::before,.amp::after{content:"";position:absolute;top:.65rem;width:.5rem;height:.5rem;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fbf8f1,#a69d8d);box-shadow:inset 0 0 0 1px rgba(60,45,20,.35)}
.amp::before{left:.8rem}.amp::after{right:.8rem}
.amp-dial{position:relative;width:7.4rem;height:7.4rem;justify-self:center}
.amp-tick{position:absolute;left:50%;top:0;width:2px;height:.5rem;margin-left:-1px;border-radius:1px;background:#6d6048;transform-origin:50% 3.7rem;transform:rotate(var(--t));transition:background 250ms,box-shadow 250ms}
.amp-tick[data-on="true"]{background:#d9941b;box-shadow:0 0 .4rem rgba(255,170,40,.85)}
.amp-knob{position:absolute;left:.9rem;top:.9rem;width:5.6rem;height:5.6rem;border-radius:50%;border:0;padding:0;cursor:pointer;background:conic-gradient(from 0deg,#f4f0e8,#b9b2a4 12%,#efeae0 25%,#a9a294 38%,#f4f0e8 50%,#b9b2a4 62%,#efeae0 75%,#a9a294 88%,#f4f0e8);box-shadow:0 6px 10px rgba(40,28,10,.4),0 0 0 1px rgba(60,45,20,.4)}
.amp-knob::before{content:"";position:absolute;inset:.45rem;border-radius:50%;background:linear-gradient(145deg,#e8e2d6,#bcb5a7);box-shadow:inset 0 1px 1px rgba(255,255,255,.85),inset 0 -2px 3px rgba(60,45,20,.25)}
.amp-pointer{position:absolute;left:50%;top:.55rem;width:3px;height:1.4rem;margin-left:-1.5px;border-radius:2px;background:#C8922A;box-shadow:0 0 .3rem rgba(255,170,40,.6);transform-origin:50% 2.25rem;transform:rotate(var(--a));transition:transform 460ms cubic-bezier(.3,1.35,.5,1)}
/* source switches: the same pill toggle as the song concierge on the home page (white track, brown-gold active pill), mounted in the panel */
.amp-keys{display:flex;align-items:center;padding:3px;border-radius:999px;background:rgba(255,255,255,.94);border:1px solid rgba(110,83,22,.4);box-shadow:inset 0 2px 5px rgba(60,45,20,.28),0 1px 0 rgba(255,255,255,.8)}
.amp-key{position:relative;flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:.6rem;min-height:3.1rem;padding:0 1.4rem;border:0;border-radius:999px;background:transparent;cursor:pointer;font-family:var(--font-inter);font-size:0.75rem;font-weight:400;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;color:#6E5316;transition:background 220ms,color 220ms}
.amp-key:hover{background:rgba(110,83,22,.08)}
.amp-key[aria-selected="true"]{background:#6E5316;color:#fff;box-shadow:0 1px 3px rgba(40,28,10,.35)}
.amp-lamp{width:.45rem;height:.45rem;border-radius:50%;background:rgba(110,83,22,.35);transition:background 250ms,box-shadow 250ms}
.amp-key[aria-selected="true"] .amp-lamp{background:#ffbf4a;box-shadow:0 0 .5rem .1rem rgba(255,170,40,.8)}
.amp-disp{padding:.8rem 1rem .85rem;border-radius:2px;background:linear-gradient(180deg,#0e0b08,#1b150e);box-shadow:inset 0 0 0 1px #000,inset 0 2px 8px rgba(0,0,0,.8),0 1px 0 rgba(255,255,255,.7);color:#ffbf4a;font-family:var(--font-inter);min-height:4.6rem}
.amp-disp-top{font-size:0.75rem;letter-spacing:.3em;text-transform:uppercase;opacity:.6}
.amp-disp-name{margin-top:.4rem;font-size:.82rem;font-weight:500;letter-spacing:.2em;text-transform:uppercase;text-shadow:0 0 .6rem rgba(255,170,40,.6)}
.amp-disp-sub{margin-top:.35rem;font-size:0.75rem;letter-spacing:.05em;line-height:1.45;opacity:.65}
.sv2-phead{padding:2.75rem 0 2.5rem}
.sv2-phead-eyebrow{display:block;font-family:var(--font-inter);font-size:0.75rem;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:#8A6A1F}
.sv2-phead-intro{display:block;font-family:var(--font-inter);font-size:.95rem;line-height:1.7;color:var(--color-ink-body);margin-top:.6rem;max-width:52ch}
.sv2-hero-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 56%}
.sv2-panel{padding-top:0;padding-bottom:1rem}
.sv2-prose{max-width:46rem}
.sv2-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4.5rem;align-items:start}
@media (max-width:900px){.sv2-newest,.sv2-two{grid-template-columns:1fr}.sv2-two{gap:3rem}.amp{grid-template-columns:1fr;gap:1rem;margin-top:2.25rem;padding:1.4rem 1rem 1.1rem}.amp-dial{display:none}.amp-key{padding:0 .4rem;gap:.35rem;font-size:0.75rem;letter-spacing:.1em;min-height:2.6rem}.amp-lamp{display:none}.amp-disp{min-height:0;padding:.7rem .9rem}.amp-disp-sub{display:none}.sv2-phead{padding:2.25rem 0 2rem}.sv2-albums{grid-template-columns:repeat(3,minmax(0,1fr))}.sv2-all-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.sv2-block{padding-bottom:3.5rem}}
@media (max-width:640px){.amp-key{min-height:2.75rem;font-size:0.75rem;letter-spacing:.08em}.amp-disp-top{font-size:0.75rem}.amp-disp-name{font-size:.82rem}.sv2-h,.sv2-phead-eyebrow{font-size:0.75rem}.sv2-year{font-size:0.75rem}.sv2-album-title{font-size:.8rem}.sv2-link,.sv2-chip{font-size:0.75rem}.sv2-link{display:inline-block;padding:.7rem 0 2px}.sv2-new{grid-template-columns:minmax(0,130px) minmax(0,1fr);gap:1.1rem}.sv2-albums{gap:.9rem}.sv2-all-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:360px){.amp-key{padding:0 .25rem;letter-spacing:.04em;font-size:0.75rem}}
@media (prefers-reduced-motion:reduce){.sv2-cover,.amp-key,.amp-lamp,.amp-pointer,.amp-tick{transition:none}.sv2-album:hover .sv2-cover,.sv2-single:hover .sv2-cover{transform:none}}
`;

function Cover({ e, className = "" }: { e: LibraryEntry; className?: string }) {
  return e.cover ? (
    <img className={`sv2-cover ${className}`} src={e.cover} alt="" loading="lazy" />
  ) : (
    <span className={`sv2-cover ${className}`} aria-hidden="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-cormorant)", fontSize: "2.4rem", color: "rgba(200,146,42,.4)" }}>“</span>
  );
}

export default function SongsPage(p: {
  entries: LibraryEntry[]; featuredIds: string[]; title: string; locale: string; footer: ReactNode;
  initial: Offer; custom: ReactNode; license: ReactNode;
  kindLabel: { album: string; ep: string; single: string }; soon: string;
  albumsLabel: string; singlesLabel: string; showAll: string; showLess: string;
  spotifyLabel: string; tidalLabel: string;
  offers: Record<Offer, string>;
  offerSubs: Record<Offer, string>;
  offerBodies: Record<Offer, string>;
  offerIntros: Record<Offer, string>;
}) {
  const nextSource = useUI().songs.nextSource;
  const [open, setOpen] = useState<Offer>(p.initial);
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash;
      const to: Offer | null = h === "#custom-song" || h === "#songs-for-you" ? "custom" : h === "#license" || h === "#sync" ? "license" : null;
      if (!to) return;
      setOpen(to);
      // the target panel is hidden in the server HTML, so the browser's own hash scroll finds nothing: bring the amplifier into view
      for (const ms of [0, 400, 1000]) window.setTimeout(() => { if (window.location.hash === h && window.scrollY < 200) document.querySelector(".amp")?.scrollIntoView({ block: "start" }); }, ms);   // repeated: Next resets scroll to 0 after mount
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const [allSingles, setAllSingles] = useState(false);
  const [still, setStill] = useState(false);   // reduced motion: poster only
  const vref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount/prop-sync state set; moving it would change timing or cause a hydration flash
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); return; }
    const v = vref.current;
    const vis = () => { if (!v) return; if (document.hidden) v.pause(); else v.play().catch(() => {}); };
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);

  const featured = p.featuredIds.map((id) => p.entries.find((e) => e.id === id)).filter(Boolean) as LibraryEntry[];
  const isFeat = (e: LibraryEntry) => featured.some((x) => x.id === e.id);
  const shelf = p.entries.filter((e) => e.kind !== "single" && !isFeat(e));
  const singlesAll = p.entries.filter((e) => e.kind === "single" && !isFeat(e));
  const LIMIT = 16;
  const singles = allSingles ? singlesAll : singlesAll.slice(0, LIMIT);

  const metaLine = (e: LibraryEntry) => [p.kindLabel[e.kind as "album" | "ep" | "single"], e.upcoming ? p.soon : null, e.meta].filter(Boolean).join(" · ");
  const yearOf = (e: LibraryEntry) => (e.upcoming ? p.soon : e.year ?? "");
  const order: Offer[] = ["listen", "custom", "license"];
  const ANGLE: Record<Offer, string> = { listen: "-45deg", custom: "0deg", license: "45deg" };

  return (
    <main className="min-h-screen" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)", ["--banner-h" as string]: HERO_BANNER_H }}>
      <style>{CSS}</style>
      <link rel="preload" as="image" href={POSTER} fetchPriority="high" />
      {/* Hero in the same system as Stories/Concerts: fixed wrap that globals.css turns into the banner band (--banner-h). Vinyl clip over its poster. */}
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" aria-hidden="true" style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(${POSTER})`, backgroundSize: "cover", backgroundPosition: "50% 56%", backgroundColor: "#14100C",
          opacity: "calc(0.06 * var(--ghost-k))", filter: "var(--ghost-filter)", mixBlendMode: "var(--ghost-blend)" as React.CSSProperties["mixBlendMode"],
        }} />
        {!still && <video ref={vref} className="sv2-hero-video" src={VIDEO} poster={POSTER} muted loop playsInline autoPlay preload="auto" aria-hidden="true" tabIndex={-1} />}
      </div>
      <div className="relative" style={{ zIndex: 1 }}>
      <div className="sv2-wrap">
        <header style={{ paddingBottom: "0" }}>
          <h1 className="font-[family-name:var(--font-cormorant)] font-light hero-title sv2-title" style={{ letterSpacing: "0.02em", lineHeight: 0.95, marginBottom: "0" }}>
            {p.title}
          </h1>
        </header>

        <div className="amp" style={{ ["--a" as string]: ANGLE[open] }}>   {/* source selector: exactly one panel is always open; lamp, knob and display all follow it */}
          <div className="amp-dial">
            {order.map((k) => (<span key={k} className="amp-tick" data-on={open === k} aria-hidden="true" style={{ ["--t" as string]: ANGLE[k] }} />))}
            <button type="button" className="amp-knob" aria-label={nextSource} onClick={() => setOpen(order[(order.indexOf(open) + 1) % order.length])}><span className="amp-pointer" aria-hidden="true" /></button>
          </div>
          <div className="amp-keys" role="tablist" aria-label={p.title} onKeyDown={(ev) => {
            const i = order.indexOf(open);
            if (ev.key === "ArrowRight") { ev.preventDefault(); setOpen(order[(i + 1) % order.length]); }
            else if (ev.key === "ArrowLeft") { ev.preventDefault(); setOpen(order[(i + order.length - 1) % order.length]); }
          }}>
            {order.map((k) => (
              <button key={k} type="button" role="tab" className="amp-key" aria-selected={open === k} aria-controls={`sv2-panel-${k}`} tabIndex={open === k ? 0 : -1} onClick={() => setOpen(k)}>
                <span className="amp-lamp" aria-hidden="true" />
                {p.offers[k]}
              </button>
            ))}
          </div>
          <div className="amp-disp" aria-hidden="true">
            <div className="amp-disp-top">Input 0{order.indexOf(open) + 1} / 03</div>
            <div className="amp-disp-name">{p.offers[open]}</div>
            <div className="amp-disp-sub">{p.offerSubs[open]}</div>
          </div>
        </div>

        <div className="sv2-phead" aria-live="polite">
          <span className="sv2-phead-eyebrow">{p.offers[open]}</span>
          <span className="sv2-phead-intro">{p.offerIntros[open]}</span>
        </div>

        <section id="sv2-panel-listen" className="sv2-panel" hidden={open !== "listen"}>
          {featured.length > 0 && (
            <div className="sv2-newest sv2-block">
              {featured.map((e) => (
                <div key={e.id} className="sv2-new">
                  <Link href={e.href} className="sv2-tile sv2-album" aria-label={e.title}><Cover e={e} /></Link>
                  <div>
                    <h2 className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)", lineHeight: 1.08 }}>
                      <Link href={e.href} style={{ color: "inherit", textDecoration: "none" }}>{e.title}</Link>
                    </h2>
                    <p style={{ marginTop: ".7rem", fontFamily: "var(--font-inter)", fontSize: "0.75rem", fontWeight: 500, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--color-ink-meta)", lineHeight: 1.7 }}>{metaLine(e)}</p>
                    {e.spotifyUrl && (
                      <div style={{ marginTop: "1rem" }}><a className="sv2-link" href={e.spotifyUrl} target="_blank" rel="noopener noreferrer">Spotify</a></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {shelf.length > 0 && (
            <div className="sv2-block">
              <h2 className="sv2-h">{p.albumsLabel}</h2>
              <ul className="sv2-albums" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {shelf.map((e) => (
                  <li key={e.id}>
                    <Link href={e.href} className="sv2-tile sv2-album">
                      <Cover e={e} />
                      <div className="sv2-album-title">{e.title}</div>
                      <div className="sv2-year">{yearOf(e)}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {singlesAll.length > 0 && (
            <div className="sv2-block" style={{ paddingBottom: "3rem" }}>
              <h2 className="sv2-h">{p.singlesLabel}</h2>
              <ul className="sv2-all-grid" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {singles.map((e) => (
                  <li key={e.id}>
                    <Link href={e.href} className="sv2-tile sv2-single" aria-label={e.title}>
                      <Cover e={e} />
                      <span className="sv2-cap">{e.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {singlesAll.length > LIMIT && (
                <button type="button" className="sv2-chip" style={{ marginTop: "1.4rem" }} onClick={() => setAllSingles((v) => !v)}>
                  {allSingles ? p.showLess : p.showAll}
                </button>
              )}
            </div>
          )}

          <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", paddingBottom: "1rem" }}>
            <a className="sv2-link" href={SPOTIFY_ARTIST} target="_blank" rel="noopener noreferrer">{p.spotifyLabel}</a>
            <a className="sv2-link" href={TIDAL_ARTIST} target="_blank" rel="noopener noreferrer">{p.tidalLabel}</a>
          </div>
        </section>

        <section id="sv2-panel-custom" className="sv2-panel" hidden={open !== "custom"}>{p.custom}</section>
        <section id="sv2-panel-license" className="sv2-panel" hidden={open !== "license"}>{p.license}</section>

        {p.footer}
      </div>
      </div>
    </main>
  );
}
