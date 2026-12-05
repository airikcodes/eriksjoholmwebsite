"use client";

// Songs page: three equal offers (Listen / Custom song / License) over the catalogue. Panels open from the offer cards or from #custom-song / #license.
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import RevealSection from "@/components/RevealSection";
import type { LibraryEntry } from "@/lib/library";

type Offer = "listen" | "custom" | "license";
const SPOTIFY_ARTIST = "https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp";
const TIDAL_ARTIST = "https://tidal.com/artist/47687355";
const HERO = "/images/songs/hero.jpg?v=2";   // Erik with guitar, natural colour (sunny festival stage photo, dsc_0262_43639757582_o.jpg from the Artistic Estate selection)
// Card photos for Custom song and License (Listen uses the newest cover). DRAFT for Erik: custom = shop.jpg crop, license = studio shot Casita_LF_6576 (window light, guitar)
const OFFER_IMG: Record<"custom" | "license", { src: string; pos: string }> = {
  custom: { src: "/images/songs/custom.jpg", pos: "46% 35%" },
  license: { src: "/images/songs/license.jpg", pos: "50% 50%" },
};

const CSS = `
html[data-theme="light"] .hero-title.sv2-title{top:calc(var(--banner-h) - 2rem);transform:translateY(-100%);font-size:clamp(3rem,8vw,5.5rem)!important}
.sv2-wrap{max-width:1100px;margin:0 auto;padding:0 1.5rem}
.sv2-link{font-family:var(--font-inter);font-size:.66rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--color-ink-meta);text-decoration:none;border-bottom:1px solid rgba(var(--meta-rgb),.3);padding-bottom:2px;transition:color 200ms}
.sv2-link:hover{color:var(--accent-ink)}
.sv2-chip{font-family:var(--font-inter);font-size:.66rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;background:none;border:0;border-bottom:1px solid transparent;padding:.35rem 0;color:var(--color-ink-meta);cursor:pointer;transition:color 200ms,border-color 200ms}
.sv2-chip:hover{color:var(--color-ink-primary)}
.sv2-chip:focus-visible,.sv2-tile:focus-visible,.sv2-btn:focus-visible,.sv2-offer:focus-visible{outline:2px solid #C8922A;outline-offset:3px}
.sv2-cover{display:block;width:100%;aspect-ratio:1;object-fit:cover;border:0;outline:0;padding:0;background:#efe9de;border-radius:2px;box-shadow:0 1px 0 rgba(var(--fg-rgb),.06);transition:transform 260ms ease}
.sv2-newest{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3.5rem}
.sv2-new{display:grid;grid-template-columns:minmax(0,170px) 1fr;gap:1.6rem;align-items:center}
.sv2-h{font-family:var(--font-inter);font-size:.62rem;letter-spacing:.3em;text-transform:uppercase;color:var(--color-ink-meta);margin:0 0 1.4rem;font-weight:500}
.sv2-block{padding-bottom:4.5rem}
.sv2-btn{display:inline-block;border:1px solid rgba(200,146,42,.45);color:var(--accent-ink);font-family:var(--font-inter);font-size:.66rem;letter-spacing:.22em;text-transform:uppercase;padding:.8rem 1.6rem;text-decoration:none;transition:border-color 200ms,color 200ms}
.sv2-btn:hover{border-color:#C8922A;color:var(--color-ink-primary)}
.sv2-albums{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:1.1rem}
.sv2-tile{display:block;text-decoration:none;position:relative;color:inherit}
.sv2-album:hover .sv2-cover,.sv2-album:focus-visible .sv2-cover{transform:translateY(-3px)}
.sv2-album-title{font-family:var(--font-inter);font-size:.74rem;line-height:1.35;margin-top:.7rem;color:var(--color-ink-body);transition:color 200ms;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sv2-album:hover .sv2-album-title{color:var(--accent-ink)}
.sv2-year{font-family:var(--font-inter);font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;color:var(--color-ink-meta);margin-top:.15rem}
.sv2-all-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.75rem}
.sv2-single:hover .sv2-cover,.sv2-single:focus-visible .sv2-cover{transform:translateY(-3px)}
.sv2-cap{position:absolute;left:0;right:0;bottom:0;padding:1.8rem .55rem .5rem;border-radius:0 0 2px 2px;background:linear-gradient(to top,rgba(13,11,9,.88),rgba(13,11,9,0));color:#f3ece0;font-family:var(--font-cormorant);font-size:.95rem;line-height:1.1;opacity:0;transition:opacity 220ms ease;pointer-events:none}
.sv2-single:hover .sv2-cap,.sv2-single:focus-visible .sv2-cap{opacity:1}
/* three photo portal cards (same language as the Storytelling show cards: photo fills the card, title on a bottom gradient) */
.sv2-offers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(1rem,2.2vw,1.75rem);padding-top:2.5rem}
.sv2-offer{position:relative;display:block;width:100%;aspect-ratio:1 / 1.08;padding:0;border:0;background:#16130f;color:#fff;text-align:left;cursor:pointer;overflow:hidden;border-radius:3px;container-type:inline-size;box-shadow:0 12px 30px rgba(28,26,23,.26);transition:transform 280ms ease,box-shadow 280ms ease,opacity 280ms ease,filter 280ms ease}
.sv2-offer-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 600ms ease}
.sv2-offer:hover .sv2-offer-img{transform:scale(1.035)}
.sv2-offer-ov{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;gap:.3rem;padding:4.5rem 1.4rem 1.3rem;background:linear-gradient(to top,rgba(0,0,0,.82),rgba(0,0,0,.5) 55%,rgba(0,0,0,0))}
.sv2-offer-label{font-family:var(--font-cormorant),'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:clamp(1.9rem,9cqw,2.6rem);line-height:1.02;letter-spacing:.01em;text-shadow:0 1px 14px rgba(0,0,0,.35)}
.sv2-offer-sub{font-family:var(--font-cormorant),'Cormorant Garamond',Georgia,serif;font-style:italic;font-size:clamp(.98rem,4.6cqw,1.15rem);line-height:1.25;opacity:.9}
.sv2-offer::after{content:"";position:absolute;left:0;right:0;bottom:0;height:4px;background:#C8922A;transform:scaleX(0);transform-origin:left;transition:transform 320ms ease}
.sv2-offer-dot{position:absolute;top:.9rem;right:.9rem;width:2rem;height:2rem;border-radius:50%;background:rgba(0,0,0,.38);display:flex;align-items:center;justify-content:center;transition:transform 260ms ease,background 260ms ease}
.sv2-offer-dot svg{display:block}
.sv2-offers[data-has-open="true"] .sv2-offer[aria-expanded="false"]{opacity:.66;filter:saturate(.8)}
.sv2-offer:hover,.sv2-offer:focus-visible{transform:translateY(-6px);box-shadow:0 20px 42px rgba(28,26,23,.34);opacity:1!important;filter:none!important}
.sv2-offer[aria-expanded="true"]{transform:translateY(-6px);box-shadow:0 0 0 2px #C8922A,0 22px 46px rgba(28,26,23,.34)}
.sv2-offer[aria-expanded="true"]::after{transform:scaleX(1)}
.sv2-offer[aria-expanded="true"] .sv2-offer-dot{background:#C8922A;transform:rotate(180deg)}
.sv2-panel{padding-top:5rem;padding-bottom:1rem}
.sv2-prose{max-width:46rem}
.sv2-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4.5rem;align-items:start}
@media (max-width:900px){.sv2-newest,.sv2-two{grid-template-columns:1fr}.sv2-two{gap:3rem}.sv2-offers{grid-template-columns:1fr}.sv2-offer{aspect-ratio:16 / 10}.sv2-offer-ov{padding-top:3.5rem}.sv2-albums{grid-template-columns:repeat(3,minmax(0,1fr))}.sv2-all-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.sv2-panel{padding-top:3.5rem}.sv2-block{padding-bottom:3.5rem}}
@media (prefers-reduced-motion:reduce){.sv2-cover,.sv2-offer,.sv2-offer-img,.sv2-offer::after{transition:none}.sv2-offer:hover,.sv2-offer[aria-expanded="true"]{transform:none}.sv2-offer:hover .sv2-offer-img,.sv2-album:hover .sv2-cover,.sv2-single:hover .sv2-cover{transform:none}}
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
}) {
  const [open, setOpen] = useState<Offer>(p.initial);
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash;
      if (h === "#custom-song" || h === "#songs-for-you") setOpen("custom");
      else if (h === "#license" || h === "#sync") setOpen("license");
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const [allSingles, setAllSingles] = useState(false);

  const featured = p.featuredIds.map((id) => p.entries.find((e) => e.id === id)).filter(Boolean) as LibraryEntry[];
  const isFeat = (e: LibraryEntry) => featured.some((x) => x.id === e.id);
  const shelf = p.entries.filter((e) => e.kind !== "single" && !isFeat(e));
  const singlesAll = p.entries.filter((e) => e.kind === "single" && !isFeat(e));
  const LIMIT = 16;
  const singles = allSingles ? singlesAll : singlesAll.slice(0, LIMIT);

  const metaLine = (e: LibraryEntry) => [p.kindLabel[e.kind as "album" | "ep" | "single"], e.upcoming ? p.soon : null, e.meta].filter(Boolean).join(" · ");
  const yearOf = (e: LibraryEntry) => (e.upcoming ? p.soon : e.year ?? "");
  const order: Offer[] = ["listen", "custom", "license"];
  const listenCover = featured[0]?.cover ?? "";

  return (
    <main className="min-h-screen" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)", ["--banner-h" as string]: "clamp(20rem, 34vw, 30rem)" }}>
      <style>{CSS}</style>
      <link rel="preload" as="image" href={HERO} fetchPriority="high" />
      {/* Photo hero in the same system as Stories/Concerts: fixed wrap that globals.css turns into the banner band (--banner-h) */}
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" aria-hidden="true" style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(${HERO})`, backgroundSize: "cover", backgroundPosition: "50% 33%",   // DRAFT for Erik: dsc_0262 sunny festival, colour, guitar; swap file in public/images/songs/hero.jpg if you prefer another
          backgroundColor: "#14100C",
          opacity: "calc(0.06 * var(--ghost-k))", filter: "var(--ghost-filter)", mixBlendMode: "var(--ghost-blend)" as React.CSSProperties["mixBlendMode"],
        }} />
      </div>
      <div className="relative" style={{ zIndex: 1 }}>
      <div className="sv2-wrap">
        <header style={{ paddingBottom: "0" }}>
          <h1 className="font-[family-name:var(--font-cormorant)] font-light hero-title sv2-title" style={{ letterSpacing: "0.02em", lineHeight: 0.95, marginBottom: "0" }}>
            {p.title}
          </h1>
        </header>

        <nav className="sv2-offers" aria-label={p.title} data-has-open="true">
          {order.map((k) => (
            <button key={k} type="button" className="sv2-offer" aria-expanded={open === k} aria-controls={`sv2-panel-${k}`} onClick={() => setOpen(k)}>
              {k === "listen" && listenCover ? (
                <img className="sv2-offer-img" src={listenCover} alt="" style={{ objectPosition: "50% 30%" }} />   /* cover art is white: the bottom gradient carries the title */
              ) : k !== "listen" ? (
                <Image className="sv2-offer-img" src={OFFER_IMG[k].src} alt="" fill sizes="(min-width: 901px) 360px, 100vw" style={{ objectPosition: OFFER_IMG[k].pos }} />
              ) : null}
              <span className="sv2-offer-ov">
                <span className="sv2-offer-label">{p.offers[k]}</span>
                <span className="sv2-offer-sub">{p.offerSubs[k]}</span>
              </span>
              <span className="sv2-offer-dot" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 6l5 5 5-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
          ))}
        </nav>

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
                    <p style={{ marginTop: ".7rem", fontFamily: "var(--font-inter)", fontSize: ".62rem", fontWeight: 500, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--color-ink-meta)", lineHeight: 1.7 }}>{metaLine(e)}</p>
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
