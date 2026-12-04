"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HOME_CAROUSEL_LOOK, HOME_CAROUSEL_TRANSITION, HOME_CAROUSEL_ANALOG } from "../lib/home-intro";

/* Photo carousel of live shows; replaces the performance-loop video band (components/IceVideo.tsx is kept, see ToldAndSung.tsx for the one-line switch back).
   Native scroll-snap track: swipe and trackpad work for free, the arrows and dots just scroll it. No autoplay.
   Photos are 1600x1200 (4:3); the slide is taller than the old video band so faces and guitars are cropped as little as possible. */

export type LiveCarouselCopy = { label: string; prev: string; next: string; dot: string };
/* Optional story mode (home "in-carousel" placement): the About sentences ride on the photos, like one Instagram post.
   lines = one sentence per slide (homeIntro.story, 8 lines); links = labels of the small links; href = locale-aware /about. */
export type LiveCarouselIntro = { lines: string[]; links: { show: string; song: string; sync: string; about: string; concerts: string; story: string; storyFull: string }; href: string; hrefConcerts: string; cover: string; coverMore?: string; slide: string };

const PHOTOS = [
  { src: "/images/live/01-amsterdam-storytelling.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/02-amsterdam-spotlight.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/03-arbogast-festival.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/04-mezrab-band.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/05-mezrab-stage.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/06-oerol.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/07-tackork-lakeside.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/08-wasa-teater-band.jpg", alt: "Erik performing live on stage" },
];

/* STORY: order of the slides in story mode; slide i shows intro.lines[i] (dictionary homeIntro.story, 8 lines, same order).
   Reorder freely: move an entry and its line together.
   place = small proper-noun caption from the alt texts (not translated).
   link  = optional small link under the sentence: show / song scroll to the request form and pick that tab, sync opens the sync site, about opens /about. */
type LinkKind = "show" | "song" | "sync" | "about" | "concerts" | "story" | "storyFull" | "mail";
const MAIL_TO = "erik@eriksjoholm.com";   // same recipient as the request form (BookingConversation TO)
const MAIL_SUBJECT = "Hello from your website";   // English only for now (translation_todo.md)
type Slide = { src: string; alt: string; place?: string; link?: LinkKind; pos?: string; cover?: boolean; video?: string; poster?: string };   // pos = CSS object-position (keeps faces in the 4:5 phone crop)
const byFile = (f: string) => PHOTOS.find((p) => p.src.includes(f))!;
const STORY: Slide[] = [
  { src: "", alt: "", cover: true },   // text-only cover (Erik, 2026-12-04): the question on rgb(22,22,22), no photo is loaded; /images/live/00-cover.jpg is now unused
  { ...byFile("02-amsterdam-spotlight"), link: "storyFull", video: "/videos/first-gig.mp4", poster: "/images/live/first-gig-poster.jpg" },                                                  // from Finland, living in Lucerne
  { ...byFile("06-oerol") },                                                 // songs that don't rush
  { ...byFile("01-amsterdam-storytelling"), place: "Amsterdam Storytelling Festival", link: "concerts" },      // storytelling shows
  { ...byFile("03-arbogast-festival"), pos: "92% 35%" },                         // performed across Europe
  { ...byFile("05-mezrab-stage"), link: "show" },                                            // a show in your room
  { ...byFile("07-tackork-lakeside"), pos: "92% 35%", link: "song" },                                        // custom song
  { ...byFile("04-mezrab-band"), pos: "30% 35%", link: "sync" },                                             // sync licensing
  { ...byFile("08-wasa-teater-band"), link: "mail" },                 // tell me what you have in mind
];
const HREF: Record<LinkKind, string> = { show: "#live-performance", song: "#custom-song", sync: "https://sync.eriksjoholm.com", about: "", concerts: "", story: "", storyFull: "", mail: "" };

/* #live-performance / #custom-song: BookingForm listens to hashchange (picks the tab, scrolls to the form). Re-clicking the same hash re-fires it. */
function jump(e: React.MouseEvent, hash: string) {
  e.preventDefault();
  if (window.location.hash === hash) window.dispatchEvent(new Event("hashchange"));
  else window.location.hash = hash;
}

/* Old home-video clip as a slide background: poster until it plays; plays from 0 only while its slide is the current one, paused otherwise; reduced motion = poster only. */
function SlideVideo({ src, poster, active }: { src: string; poster?: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (active) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
  }, [active]);
  return <video ref={ref} className="live-video" src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />;
}

export default function LiveCarousel({ c, intro }: { c: LiveCarouselCopy; intro?: LiveCarouselIntro }) {
  const bars = HOME_CAROUSEL_LOOK !== "classic";
  const projected = HOME_CAROUSEL_LOOK === "projected";
  const [xf, setXf] = useState<{ from: number; k: number } | null>(null);   // projected look: plain crossfade (old photo fades out over the new one)
  const slides: Slide[] = intro ? STORY : PHOTOS;
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);   // starts the slow fade-in of the text cover once the carousel is on screen
  useEffect(() => {
    const el = root.current;
    if (!el || seen) return;
    // Watch the cover text itself (not the whole block): the fade starts only once the words are really on screen,
    // a little above the bottom edge, so it is never spent while the text is still below the fold.
    let io: IntersectionObserver | null = null, raf = 0;
    let tries = 0;
    const start = () => {
      const found = el.querySelector<HTMLElement>(".live-cover--text");
      if (!found && tries++ < 30) { raf = window.setTimeout(start, 100) as unknown as number; return; }   // slides not rendered yet: wait, never fall back early
      const target = found ?? el;
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io?.disconnect(); } }, { threshold: target === el ? 0.4 : 0.9, rootMargin: target === el ? "0px" : "0px 0px -25% 0px" });
      io.observe(target);
    };
    raf = requestAnimationFrame(() => { raf = requestAnimationFrame(start); });   // after the slides have rendered
    return () => { cancelAnimationFrame(raf); window.clearTimeout(raf); io?.disconnect(); };
  }, [seen]);
  const [cur, setCur] = useState(0);
  const water = HOME_CAROUSEL_TRANSITION === "water" && !projected;   // the projected look dissolves into the wall itself: no reflection band under it
  /* Water reflection: at most two layers (previous + current) are mounted so only the visible photo is requested; the older one is dropped after the crossfade. */
  const [layers, setLayers] = useState<number[]>([0]);
  const [ripple, setRipple] = useState(false);
  useEffect(() => {
    if (!water) return;
    setLayers((l) => (l[l.length - 1] === cur ? l : [l[l.length - 1], cur]));
    const t = setTimeout(() => setLayers((l) => l.slice(-1)), 800);
    return () => clearTimeout(t);
  }, [cur, water]);
  /* feDisplacementMap on HTML content is unreliable in Safari/iOS (WebKit): there the reflection stays a plain mirrored, softly blurred fade. */
  useEffect(() => {
    const ua = navigator.userAgent;
    const ios = /iP(hone|ad|od)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const safari = /^((?!chrome|chromium|android|crios|fxios).)*safari/i.test(ua);
    setRipple(!ios && !safari);
  }, []);
  const n = slides.length;
  const label = (i: number) => (intro?.slide ?? c.dot).replace("{n}", String(i + 1)).replace("{total}", String(n));

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const j = HOME_CAROUSEL_LOOK !== "classic" ? Math.max(0, Math.min(n - 1, i)) : (i + n) % n;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = j * el.clientWidth;
    if (projected && !reduce) {   // plain soft crossfade: the previous photo fades out over the instantly swapped new slide (no flash, no bloom)
      const from = Math.round(el.scrollLeft / (el.clientWidth || 1));
      if (from !== j) setXf((x) => ({ from, k: (x?.k ?? 0) + 1 }));
    }
    el.scrollTo({ left, behavior: reduce || projected ? "auto" : "smooth" });
  }, [n]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = el.clientWidth || 1;
        setCur(Math.max(0, Math.min(n - 1, Math.round(el.scrollLeft / w))));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [n]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(cur - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goTo(cur + 1); }
  };

  return (
    <div ref={root} className={`live-carousel${seen ? " is-seen" : ""}${intro ? " live-carousel--story" : ""}${bars ? " live-carousel--bars" : ""}${projected ? " live-carousel--projected" : ""}${HOME_CAROUSEL_ANALOG ? " live-carousel--analog" : ""}`} role="region" aria-roledescription="carousel" aria-label={c.label} onKeyDown={onKey}>
      {projected && xf && <div key={xf.k} className="live-xfade" aria-hidden="true"><Image src={slides[xf.from].src} alt="" fill sizes="100vw" /></div>}
      {bars && (
        <div className="live-bars">
          {slides.map((p, i) => (
            <button type="button" key={`${p.src}-${i}`} className={`live-bar${i <= cur ? " is-on" : ""}`} aria-label={label(i)} aria-current={i === cur ? "true" : undefined} onClick={() => goTo(i)} />
          ))}
        </div>
      )}
      {bars && <div className="sr-only" aria-live="polite" aria-atomic="true">{label(cur)}</div>}
      <div className="live-track" ref={track}>
        {slides.map((p, i) => {
          const text = intro ? (p.cover ? intro.cover : intro.lines[i - 1]) : undefined;
          const cap = !!(intro && (text || p.place || p.link));
          return (
            <div className={`live-slide${p.cover && !p.src ? " live-slide--textcover" : ""}${cap ? " live-slide--cap" : ""}${i === cur ? " is-cur" : ""}`} key={`${p.src}-${i}`} role="group" aria-roledescription="slide" aria-label={label(i)}>
              <div className="live-photo">
              {p.video && <SlideVideo src={p.video} poster={p.poster} active={i === cur} />}
              {p.src && !p.video && <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1500px) 1400px, 100vw" unoptimized priority={i === 0} loading={i === 0 ? undefined : "lazy"} style={p.pos ? { objectPosition: p.pos } : undefined} />}
              {HOME_CAROUSEL_ANALOG && p.src && <span className="live-analog" aria-hidden="true" />}
              {bars && i === cur && (
                <>
                  {i > 0 && <button type="button" tabIndex={-1} className="live-zone live-zone--prev" aria-label={c.prev} onClick={() => goTo(cur - 1)} />}
                  {i === 0 && p.cover && <button type="button" tabIndex={-1} className="live-zone live-zone--prev" aria-label={c.next} onClick={() => goTo(1)} />}
                  {i < n - 1 && <button type="button" tabIndex={-1} className="live-zone live-zone--next" aria-label={c.next} onClick={() => goTo(cur + 1)} />}
                </>
              )}
              </div>
              {cap && intro && (
                <div className="live-cap">
                  {p.cover && text ? (
                    <button type="button" className={`live-cover${p.src ? "" : " live-cover--text"}`} onClick={() => goTo(1)}>
                      <span className="live-cap-text">{text}</span>
                      {intro.coverMore && <span className="live-cover-more">{intro.coverMore}</span>}
                    </button>
                  ) : text && <p className="live-cap-text">{text}</p>}
                  {p.place && <p className="live-cap-place">{p.place}</p>}
                  {(p.link === "about" || p.link === "story" || p.link === "storyFull") && <Link href={intro.href} className="live-more">{intro.links[p.link]}</Link>}
                  {p.link === "concerts" && <Link href={intro.hrefConcerts} className="live-more">{intro.links.concerts}</Link>}
                  {p.link === "mail" && <a href={`mailto:${MAIL_TO}?subject=${encodeURIComponent(MAIL_SUBJECT)}`} className="live-more live-more--mail">{MAIL_TO}</a>}
                  {p.link && p.link !== "mail" && p.link !== "about" && p.link !== "concerts" && p.link !== "story" && p.link !== "storyFull" && (
                    <a href={HREF[p.link]} className="live-more" onClick={p.link === "sync" ? undefined : (e) => jump(e, HREF[p.link!])}>{intro.links[p.link]}</a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <button type="button" className="live-btn live-btn--prev" aria-label={c.prev} aria-disabled={bars && cur === 0 ? "true" : undefined} onClick={() => goTo(cur - 1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" className="live-btn live-btn--next" aria-label={c.next} aria-disabled={bars && cur === n - 1 ? "true" : undefined} onClick={() => goTo(cur + 1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      {!bars && <div className="live-dots">
        {slides.map((p, i) => (
          <button type="button" key={`${p.src}-${i}`} className="live-dot" aria-label={label(i)} aria-current={i === cur ? "true" : undefined} onClick={() => goTo(i)} />
        ))}
      </div>}
      {water && (
        <div className={`live-reflect${ripple ? " live-reflect--ripple" : ""}`} aria-hidden="true">
          <div className="live-reflect-clip">
            {layers.map((i) => (
              <div className="live-reflect-layer" key={i}>
                <Image src={slides[i].src} alt="" fill sizes="100vw" />
              </div>
            ))}
          </div>
          <span className="live-reflect-sheen" />
          {ripple && (
            <svg width="0" height="0" focusable="false" style={{ position: "absolute" }}>
              <filter id="live-ripple" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.004 0.07" numOctaves="1" seed="4" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </svg>
          )}
        </div>
      )}
      {HOME_CAROUSEL_TRANSITION === "fade" && !projected && <div className="live-fade" aria-hidden="true" />}
    </div>
  );
}
