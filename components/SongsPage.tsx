"use client";

// Songs page: three equal offers (Listen / Custom song / License) over the catalogue. Panels open from the offer cards or from #custom-song / #license.
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import RevealSection from "@/components/RevealSection";
import type { LibraryEntry } from "@/lib/library";

type Offer = "listen" | "custom" | "license";
const SPOTIFY_ARTIST = "https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp";
const TIDAL_ARTIST = "https://tidal.com/artist/47687355";

const CSS = `
.sv2-wrap{max-width:1100px;margin:0 auto;padding:0 1.5rem}
.sv2-link{font-family:var(--font-inter);font-size:.68rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--color-ink-meta);text-decoration:none;border-bottom:1px solid rgba(var(--meta-rgb),.3);padding-bottom:2px;transition:color 200ms}
.sv2-link:hover{color:var(--accent-ink)}
.sv2-chip{font-family:var(--font-inter);font-size:.68rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;background:none;border:0;border-bottom:1px solid transparent;padding:.35rem 0;color:var(--color-ink-meta);cursor:pointer;transition:color 200ms,border-color 200ms}
.sv2-chip:hover{color:var(--color-ink-primary)}
.sv2-chip[aria-pressed="true"]{color:var(--color-ink-primary);border-bottom-color:#C8922A}
.sv2-chip:focus-visible,.sv2-tile:focus-visible,.sv2-btn:focus-visible{outline:2px solid #C8922A;outline-offset:3px}
.sv2-cover{display:block;width:100%;aspect-ratio:1;object-fit:cover;border:1px solid rgba(var(--fg-rgb),.08);background:#14110d;border-radius:var(--radius-s);transition:transform 260ms ease,border-color 260ms ease,box-shadow 260ms ease}
.sv2-feat-cover{box-shadow:0 18px 50px -24px rgba(var(--fg-rgb),.35)}
.sv2-newest{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3rem}
.sv2-new{display:grid;grid-template-columns:minmax(0,240px) 1fr;gap:1.6rem;align-items:end}
.sv2-pro{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4rem;padding:4rem 0}
.sv2-band{background:rgba(var(--fg-rgb),.04);border-top:1px solid rgba(var(--fg-rgb),.05);border-bottom:1px solid rgba(var(--fg-rgb),.05)}
.sv2-h{font-family:var(--font-inter);font-size:.62rem;letter-spacing:.3em;text-transform:uppercase;color:var(--color-ink-meta);margin:0 0 1.25rem}
.sv2-yrow{display:grid;grid-template-columns:5.5rem 1fr;gap:1rem;align-items:start}
.sv2-yrow+.sv2-yrow{margin-top:1.1rem}
.sv2-ylab{font-family:var(--font-cormorant);font-weight:300;font-size:1.7rem;line-height:1;color:var(--color-ink-primary);padding-top:.1rem}
.sv2-btn{display:inline-block;border:1px solid rgba(200,146,42,.45);color:var(--accent-ink);font-family:var(--font-inter);font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;padding:.8rem 1.6rem;text-decoration:none;transition:border-color 200ms,color 200ms}
.sv2-btn:hover{border-color:#C8922A;color:var(--color-ink-primary)}
.sv2-albums{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:1.25rem}
.sv2-tile{display:block;text-decoration:none;position:relative;color:inherit}
.sv2-album:hover .sv2-cover,.sv2-album:focus-visible .sv2-cover{transform:translateY(-4px);border-color:rgba(200,146,42,.7)}
.sv2-album-title{font-family:var(--font-cormorant);font-weight:400;font-size:1.15rem;line-height:1.15;margin-top:.8rem;color:var(--color-ink-primary);transition:color 200ms}
.sv2-album:hover .sv2-album-title{color:var(--accent-ink)}
.sv2-year{font-family:var(--font-inter);font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:var(--color-ink-meta);margin-top:.35rem}
.sv2-singles{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:.7rem}
.sv2-single:hover .sv2-cover,.sv2-single:focus-visible .sv2-cover{border-color:rgba(200,146,42,.7);transform:translateY(-3px)}
.sv2-cap{position:absolute;left:1px;right:1px;bottom:1px;padding:1.8rem .55rem .5rem;border-radius:0 0 var(--radius-s) var(--radius-s);background:linear-gradient(to top,rgba(13,11,9,.88),rgba(13,11,9,0));color:#f3ece0;font-family:var(--font-cormorant);font-size:.95rem;line-height:1.1;opacity:0;transition:opacity 220ms ease;pointer-events:none}
.sv2-single:hover .sv2-cap,.sv2-single:focus-visible .sv2-cap{opacity:1}
.sv2-offers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem}
.sv2-offer{position:relative;display:flex;flex-direction:column;justify-content:space-between;text-align:left;min-height:5rem;padding:.7rem 1.5rem .5rem;border:1px solid rgba(var(--fg-rgb),.14);border-top:3px solid rgba(var(--fg-rgb),.14);background:rgba(var(--fg-rgb),.035);color:var(--color-ink-primary);cursor:pointer;border-radius:var(--radius-s);transition:background 220ms,border-color 220ms,transform 220ms}
.sv2-offer:hover{background:rgba(var(--fg-rgb),.07);transform:translateY(-3px)}
.sv2-offer[aria-expanded="true"]{background:rgba(200,146,42,.12);border-color:rgba(200,146,42,.55);border-top-color:#C8922A}
.sv2-offer:focus-visible{outline:2px solid #C8922A;outline-offset:3px}
.sv2-offer-label{font-family:var(--font-cormorant);font-weight:300;font-size:clamp(2.2rem,4.2vw,3.2rem);line-height:1;letter-spacing:.01em;margin:0}
.sv2-offer-chev{align-self:flex-end;font-size:1.1rem;color:var(--accent-ink);transition:transform 220ms}
.sv2-offer[aria-expanded="true"] .sv2-offer-chev{transform:rotate(180deg)}
.sv2-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4rem;align-items:start}
.sv2-all-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:.7rem}
@media (max-width:900px){.sv2-newest,.sv2-pro,.sv2-two,.sv2-offers{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.sv2-cover{transition:none}.sv2-album:hover .sv2-cover,.sv2-single:hover .sv2-cover{transform:none}}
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

  return (
    <main className="min-h-screen" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)", ["--banner-h" as string]: "22rem" }}>
      <style>{CSS}</style>
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" aria-hidden="true" style={{ position: "absolute", inset: 0, background: "#14100C", opacity: "calc(0.06 * var(--ghost-k))" }} />
      </div>
      <div className="relative" style={{ zIndex: 1 }}>
      <div className="sv2-wrap">
        <header style={{ paddingTop: "5.5rem", paddingBottom: "0" }}>
          <h1 className="font-[family-name:var(--font-cormorant)] font-light hero-title" style={{ fontSize: "clamp(3rem, 9vw, 6rem)", letterSpacing: "0.02em", lineHeight: 0.95, marginBottom: "0" }}>
            {p.title}
          </h1>
        </header>

        <nav className="sv2-offers" aria-label={p.title} style={{ paddingTop: "0.5rem" }}>
          {order.map((k) => (
            <button key={k} type="button" className="sv2-offer" aria-expanded={open === k} aria-controls={`sv2-panel-${k}`} onClick={() => setOpen(k)}>
              <span>
                <span className="sv2-offer-label" style={{ display: "block" }}>{p.offers[k]}</span>
              </span>
              <span className="sv2-offer-chev" aria-hidden="true">&#8964;</span>
            </button>
          ))}
        </nav>

        <section id="sv2-panel-listen" hidden={open !== "listen"} style={{ paddingTop: "2rem" }}>
          {featured.length > 0 && (
            <div className="sv2-newest" style={{ paddingBottom: "3rem" }}>
              {featured.map((e) => (
                <div key={e.id} className="sv2-new">
                  <Link href={e.href} className="sv2-tile" aria-label={e.title}><Cover e={e} className="sv2-feat-cover" /></Link>
                  <div>
                    <h2 className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", lineHeight: 1.05 }}>
                      <Link href={e.href} style={{ color: "inherit", textDecoration: "none" }}>{e.title}</Link>
                    </h2>
                    <p style={{ marginTop: ".8rem", fontFamily: "var(--font-inter)", fontSize: ".66rem", fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--color-ink-body)", lineHeight: 1.7 }}>{metaLine(e)}</p>
                    {e.spotifyUrl && (
                      <div style={{ marginTop: "1.2rem" }}><a className="sv2-btn" href={e.spotifyUrl} target="_blank" rel="noopener noreferrer">Spotify</a></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {shelf.length > 0 && (
            <div style={{ paddingBottom: "3rem" }}>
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
            <div style={{ paddingBottom: "2.5rem" }}>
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

          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", paddingBottom: "1rem" }}>
            <a className="sv2-link" href={SPOTIFY_ARTIST} target="_blank" rel="noopener noreferrer">{p.spotifyLabel}</a>
            <a className="sv2-link" href={TIDAL_ARTIST} target="_blank" rel="noopener noreferrer">{p.tidalLabel}</a>
          </div>
        </section>

        <section id="sv2-panel-custom" hidden={open !== "custom"} style={{ paddingTop: "1.25rem" }}>{p.custom}</section>
        <section id="sv2-panel-license" hidden={open !== "license"} style={{ paddingTop: "1.25rem" }}>{p.license}</section>

        {p.footer}
      </div>
      </div>
    </main>
  );
}
