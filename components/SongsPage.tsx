"use client";

// Songs page: three equal offers (Listen / Custom song / License) over the catalogue. Three stacked sections with a text sub-nav; anchors #listen / #custom-song / #license (old #songs-for-you and #sync kept).
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import RevealSection from "@/components/RevealSection";
import BannerVideo from "@/components/BannerVideo";
import type { LibraryEntry } from "@/lib/library";
import { HERO_BANNER_H } from '@/lib/layout';

type Offer = "listen" | "custom" | "license";
const ANCHOR: Record<Offer, string> = { listen: "listen", custom: "custom-song", license: "license" };   // /songs#listen, #custom-song, #license (old #songs-for-you and #sync have their own anchors)
const SPOTIFY_ARTIST = "https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp";
const TIDAL_ARTIST = "https://tidal.com/artist/47687355";
const POSTER = "/videos/songs-banner-poster.jpg";   // still of the banner clip: fallback + reduced motion
const VIDEO = "/videos/songs-banner.mp4";   // 30 s seamless loop (fades from/to black): colour shots from "Ray of Light" + old b/w film from "For the love", no audio
// DRAFT for Erik: public/images/songs/hero.jpg (festival photo) is kept on disk but no longer used; swap it back into the hero if the vinyl clip is not wanted

const CSS = `
html[data-theme="light"] .hero-title.sv2-title{top:calc(var(--banner-h) - 2rem);transform:translateY(-100%);font-size:clamp(2rem,min(8vw,12svh),5.5rem)!important}
.sv2-wrap{max-width:1100px;margin:0 auto;padding:0 1.5rem}
.sv2-link{font-family:var(--font-inter);font-size:0.75rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--color-ink-meta);text-decoration:none;border-bottom:1px solid rgba(var(--meta-rgb),.3);padding-bottom:2px;transition:color 200ms}
.sv2-link:hover{color:var(--accent-ink)}
.sv2-chip{font-family:var(--font-inter);font-size:0.75rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;background:none;border:0;border-bottom:1px solid transparent;padding:.35rem 0;color:var(--color-ink-meta);cursor:pointer;transition:color 200ms,border-color 200ms}
.sv2-chip:hover{color:var(--color-ink-primary)}
.sv2-chip:focus-visible,.sv2-sub a:focus-visible,.sv2-tile:focus-visible,.sv2-btn:focus-visible,.sv2-offer:focus-visible{outline:2px solid #C8922A;outline-offset:3px}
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
.sv2-sub{display:flex;flex-wrap:wrap;gap:.25rem 1.75rem;padding:1.25rem 0 .5rem}
.sv2-sub a{font-family:var(--font-inter);font-size:0.8rem;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--color-ink-meta);text-decoration:none;padding:.65rem 0;border-bottom:1px solid transparent;transition:color 200ms,border-color 200ms}
.sv2-sub a:hover{color:var(--color-ink-primary)}
.sv2-sub a[aria-current="true"]{color:var(--accent-ink);border-bottom-color:#C8922A}
.sv2-sec{scroll-margin-top:6rem;padding-top:4.5rem}
.sv2-sec+.sv2-sec{margin-top:4.5rem;border-top:1px solid rgba(var(--fg-rgb),0.07)}
.sv2-sec-h:focus{outline:none}
.sv2-sec-h{font-size:clamp(2rem,5vw,3.2rem);line-height:1.05;color:var(--color-ink-primary)}
.sv2-sec-line{font-family:var(--font-inter);font-size:1rem;line-height:1.8;color:var(--color-ink-body);margin:.9rem 0 2.5rem;max-width:52ch}
.sv2-prose{max-width:46rem}
@media (max-width:900px){.sv2-newest{grid-template-columns:1fr}.sv2-albums{grid-template-columns:repeat(3,minmax(0,1fr))}.sv2-all-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.sv2-block{padding-bottom:3.5rem}}
@media (max-width:640px){.sv2-h{font-size:0.75rem}.sv2-year{font-size:0.75rem}.sv2-album-title{font-size:.8rem}.sv2-link,.sv2-chip{font-size:0.75rem}.sv2-link{display:inline-block;padding:.7rem 0 2px}.sv2-new{grid-template-columns:minmax(0,130px) minmax(0,1fr);gap:1.1rem}.sv2-albums{gap:.9rem}.sv2-all-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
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
  custom: ReactNode; license: ReactNode;
  kindLabel: { album: string; ep: string; single: string }; soon: string;
  albumsLabel: string; singlesLabel: string; showAll: string; showLess: string;
  spotifyLabel: string; tidalLabel: string;
  offers: Record<Offer, string>;
  offerIntros: Record<Offer, string>;
}) {
  const [active, setActive] = useState<Offer>("listen");
  const lock = useRef(false);   // true while the sub-nav scroll animation runs: the observer must not change the active link
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => {
    // Old hashes (#songs-for-you, #sync) have their own anchors; Next resets scroll after mount, so re-scroll to a hash target a few times.
    const h = window.location.hash.slice(1);
    const el = h ? document.getElementById(h) : null;
    const timers = el ? [0, 400, 1000].map((ms) => window.setTimeout(() => { if (window.location.hash.slice(1) === h && window.scrollY < 200) el.scrollIntoView({ block: "start" }); }, ms)) : [];
    const secs = (["listen", "custom", "license"] as Offer[]).map((k) => [k, document.getElementById(ANCHOR[k])] as const).filter((x) => x[1]);
    const io = new IntersectionObserver((es) => {
      if (lock.current) return;
      for (const e of es) if (e.isIntersecting) { const k = secs.find((x) => x[1] === e.target)?.[0]; if (k) setActive(k); }
    }, { rootMargin: "-30% 0px -60% 0px" });
    secs.forEach((x) => io.observe(x[1]!));
    return () => { timers.forEach(window.clearTimeout); io.disconnect(); };
  }, []);
  /* Sub-nav click: an eased scroll (about 0.6 to 0.9 s) to the section heading, ~6rem below the top; URL hash updated without a jump;
     focus moves to the heading afterwards. Uses the site's Lenis instance when present, else a rAF loop. Reduced motion: instant.
     Any wheel / touch / key / mouse input cancels it. Deep links on load are untouched (native hash scroll + re-scroll in the effect above). */
  const goTo = (k: Offer) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const h = document.getElementById(`sv2-h-${k}`);
    if (!h) return;
    e.preventDefault();
    stop.current?.();
    const from = window.scrollY;
    const target = Math.max(0, from + h.getBoundingClientRect().top - 96);
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const dur = Math.min(900, Math.max(600, 450 + Math.abs(target - from) * 0.2));
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lock.current = true;
    setActive(k);
    if (window.location.hash !== `#${ANCHOR[k]}`) window.history.pushState(null, "", `#${ANCHOR[k]}`);
    let raf = 0;
    const evs = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    let finished = false;
    const finish = (focus: boolean) => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      evs.forEach((n) => window.removeEventListener(n, cancel));
      lock.current = false; stop.current = null;
      if (focus) h.focus({ preventScroll: true });
    };
    function cancel() { if (lenis) lenis.scrollTo(window.scrollY, { immediate: true }); finish(false); }
    stop.current = cancel;
    if (reduce) { if (lenis) lenis.scrollTo(target, { immediate: true }); else window.scrollTo(0, target); finish(true); return; }
    evs.forEach((n) => window.addEventListener(n, cancel, { passive: true }));
    if (lenis) { lenis.scrollTo(target, { duration: dur / 1000, easing: ease, lock: false, onComplete: () => finish(true) }); return; }
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, from + (target - from) * ease(t));
      if (t < 1) raf = requestAnimationFrame(step); else finish(true);
    };
    raf = requestAnimationFrame(step);
  };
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
    <main className="min-h-screen" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)", ["--banner-h" as string]: HERO_BANNER_H }}>
      <style>{CSS}</style>
      <link rel="preload" as="image" href={POSTER} fetchPriority="high" />
      {/* Hero in the same system as Stories/Concerts: fixed wrap that globals.css turns into the banner band (--banner-h). Banner clip (components/BannerVideo.tsx) over its poster. */}
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" aria-hidden="true" style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(${POSTER})`, backgroundSize: "cover", backgroundPosition: "50% 40%", backgroundColor: "#14100C",
          opacity: "calc(0.06 * var(--ghost-k))", filter: "var(--ghost-filter)", mixBlendMode: "var(--ghost-blend)" as React.CSSProperties["mixBlendMode"],
        }}>
          <BannerVideo src={VIDEO} poster={POSTER} position="50% 40%" />
        </div>
      </div>
      <div className="relative" style={{ zIndex: 1 }}>
      <div className="sv2-wrap">
        <header style={{ paddingBottom: "0" }}>
          <h1 className="font-[family-name:var(--font-cormorant)] font-light hero-title sv2-title" style={{ letterSpacing: "0.02em", lineHeight: 0.95, marginBottom: "0" }}>
            {p.title}
          </h1>
        </header>

        <nav className="sv2-sub" aria-label={p.title}>
          {order.map((k) => (<a key={k} href={`#${ANCHOR[k]}`} onClick={goTo(k)} aria-current={active === k ? "true" : undefined}>{p.offers[k]}</a>))}
        </nav>

        <section id="listen" className="sv2-sec" aria-labelledby="sv2-h-listen" style={{ paddingTop: "2.5rem" }}>
          <h2 id="sv2-h-listen" className="font-[family-name:var(--font-cormorant)] font-light sv2-sec-h" tabIndex={-1}>{p.offers.listen}</h2>
          <p className="sv2-sec-line">{p.offerIntros.listen}</p>
          {featured.length > 0 && (
            <div className="sv2-newest sv2-block">
              {featured.map((e) => (
                <div key={e.id} className="sv2-new">
                  <Link href={e.href} className="sv2-tile sv2-album" aria-label={e.title}><Cover e={e} /></Link>
                  <div>
                    <h3 className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)", lineHeight: 1.08 }}>
                      <Link href={e.href} style={{ color: "inherit", textDecoration: "none" }}>{e.title}</Link>
                    </h3>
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
              <h3 className="sv2-h">{p.albumsLabel}</h3>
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
              <h3 className="sv2-h">{p.singlesLabel}</h3>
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

        <section id="custom-song" className="sv2-sec" aria-labelledby="sv2-h-custom">
          <span id="songs-for-you" aria-hidden="true" style={{ scrollMarginTop: "6rem" }} />
          <h2 id="sv2-h-custom" className="font-[family-name:var(--font-cormorant)] font-light sv2-sec-h" tabIndex={-1}>{p.offers.custom}</h2>
          <p className="sv2-sec-line">{p.offerIntros.custom}</p>
          {p.custom}
        </section>
        <section id="license" className="sv2-sec" aria-labelledby="sv2-h-license">
          <span id="sync" aria-hidden="true" style={{ scrollMarginTop: "6rem" }} />
          <h2 id="sv2-h-license" className="font-[family-name:var(--font-cormorant)] font-light sv2-sec-h" tabIndex={-1}>{p.offers.license}</h2>
          <p className="sv2-sec-line">{p.offerIntros.license}</p>
          {p.license}
        </section>

        {p.footer}
      </div>
      </div>
    </main>
  );
}
