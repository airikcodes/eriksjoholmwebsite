"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { preload } from "react-dom";
import Link from "next/link";
import { HOME_CAROUSEL_LOOK, HOME_CAROUSEL_TRANSITION, HOME_CAROUSEL_ANALOG } from "../lib/home-intro";

/* Photo carousel of live shows; replaces the performance-loop video band (components/IceVideo.tsx is kept, see ToldAndSung.tsx for the one-line switch back).
   Native scroll-snap track: swipe and trackpad work for free, the arrows and dots just scroll it. No autoplay.
   Photos are 1600x1200 (4:3); the slide is taller than the old video band so faces and guitars are cropped as little as possible. */

/* TRANSITION TUNING (Erik: slow, gentle, premium). All timings in one place; they reach the CSS as --lc-* custom properties on the carousel root. */
export const XFADE_MS = 1300;             // image crossfade: the new slide fades in over the old one (the old one stays solid underneath, so there is never a dark dip)
export const EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";   // ease-out: soft start, long gentle landing
export const SETTLE_SCALE = 1.04;         // the incoming photo starts this much larger and settles to 1
export const SETTLE_MS = 2200;            // length of that slow settle (longer than the fade, no bounce)
export const CAP_DELAY_MS = 350;          // caption arrives this long after the image starts to appear
export const CAP_MS = 750;                // caption fade + drift
export const CAP_DRIFT_PX = 8;            // caption rises this many px while it fades in
export const CAP_OUT_MS = 300;            // caption leaves first and softer than the image
export const BAR_MS = 900;                // progress bar fill
export const SWIPE_PX = 45;               // drag distance that counts as a swipe
export const WHEEL_COOLDOWN_MS = 500;     // extra rest after a trackpad flick before the next one counts
export const REDUCED_MS = 250;            // reduced motion: short plain crossfade

export type LiveCarouselCopy = { label: string; prev: string; next: string; dot: string };
/* Optional story mode (home "in-carousel" placement): the About sentences ride on the photos, like one Instagram post.
   lines = one sentence per slide (homeIntro.story, 8 lines); links = labels of the small links; href = locale-aware /about. */
export type LiveCarouselIntro = { lines: string[]; links: { show: string; song: string; sync: string; about: string; concerts: string; story: string; storyFull: string; contact?: string }; href: string; hrefContact: string; hrefConcerts: string; cover: string; coverMore?: string; slide: string };

const PHOTOS = [
  { src: "/images/live/web/01-amsterdam-storytelling.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/web/02-amsterdam-spotlight.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/web/03-arbogast-festival.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/web/04-mezrab-band.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/web/05-mezrab-stage.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/web/06-oerol.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/web/07-tackork-lakeside.jpg", alt: "Erik performing live on stage" },
  { src: "/images/live/web/08-wasa-teater-band.jpg", alt: "Erik performing live on stage" },
];

/* STORY: order of the slides in story mode; slide i shows intro.lines[i] (dictionary homeIntro.story, 8 lines, same order).
   Reorder freely: move an entry and its line together.
   place = small proper-noun caption from the alt texts (not translated).
   link  = optional small link under the sentence: show / song scroll to the request form and pick that tab, sync opens the sync site, about opens /about. */
type LinkKind = "show" | "song" | "sync" | "about" | "concerts" | "story" | "storyFull" | "contact";
type Slide = { src: string; alt: string; place?: string; link?: LinkKind; pos?: string; cover?: boolean; video?: string; poster?: string; always?: boolean };   // always = video plays continuously from load (cover); pos = CSS object-position (keeps faces in the 4:5 phone crop)
export const AUTOPLAY_MS = 5500;           // story mode: each slide stays this long, then the next one follows by itself (like Instagram stories); the last loops back to the first
const byFile = (f: string) => PHOTOS.find((p) => p.src.includes(f))!;
const STORY: Slide[] = [
  { src: "", alt: "", cover: true, video: "/videos/pearl-cover.mp4", poster: "/videos/pearl-cover-poster.jpg", always: true },   // text-only cover (Erik, 2026-12-04): the question on rgb(22,22,22), no photo is loaded; /images/live/00-cover.jpg is now unused
  { ...byFile("02-amsterdam-spotlight"), link: "storyFull", video: "/videos/first-gig.mp4", poster: "/images/live/first-gig-poster.jpg" },                                                  // from Finland, living in Lucerne
  { ...byFile("06-oerol") },                                                 // songs that don't rush
  { ...byFile("01-amsterdam-storytelling"), place: "Amsterdam Storytelling Festival", link: "concerts" },      // storytelling shows
  { src: "/images/concerts/band/band-05.jpg", alt: "Erik performing at an outdoor festival", pos: "30% 50%" },           // performed across Europe (daylight festival; was the Arbogast photo)
  { src: "/images/stories/luck/stage-wide.jpg", alt: "Erik and a storyteller on a festival stage", link: "show" },     // a show in your room (pink festival stage; was the Mezrab duo)
  { src: "/images/concerts/duo/duo-03.jpg", alt: "Erik performing as a duo outdoors", link: "song" },                   // custom song (daylight duo; was the lakeside photo)
  { src: "/images/concerts/troubadour/troubadour-09.jpg", alt: "Erik singing and playing guitar", link: "sync" },       // sync licensing (warm solo shot; was the Mezrab band)
  { src: "/images/concerts/band/band-02.jpg", alt: "Erik with a band on stage", link: "contact" },                      // tell me what you have in mind (full band; was the Wasa Teater photo)
];
const HREF: Record<LinkKind, string> = { show: "#live-performance", song: "#custom-song", sync: "https://sync.eriksjoholm.com", about: "", concerts: "", story: "", storyFull: "", contact: "" };

/* #live-performance / #custom-song: BookingForm listens to hashchange (picks the tab, scrolls to the form). Re-clicking the same hash re-fires it. */
function jump(e: React.MouseEvent, hash: string) {
  e.preventDefault();
  if (window.location.hash === hash) window.dispatchEvent(new Event("hashchange"));
  else window.location.hash = hash;
}

/* LOADING (Erik: "first the text, then the gradient, then the image"): a slide is never shown half-built.
   Photos are 1600 px web versions in /images/live/web (originals untouched). After the cover has its poster, every slide's media is fetched and
   decoded in the background, the next and previous slide first. A move only starts once the target is decoded (the current slide is held a
   moment if not), so the caption and scrim, which live inside the slide, can only ever arrive together with or after the picture. */
export const READY_TIMEOUT_MS = 6000;       // never hold a move longer than this, even if a file is slow or missing
const decoded = new Map<string, Promise<void>>();   // one decode per URL for the whole page (also safe under React strict-mode double effects)
const decodeUrl = (url: string) => {
  let pr = decoded.get(url);
  if (!pr) {
    pr = new Promise<void>((res) => { const im = new window.Image(); im.decoding = "async"; im.onerror = () => res(); im.src = url; const to = window.setTimeout(res, 3000); (im.decode ? im.decode() : Promise.resolve()).then(() => { window.clearTimeout(to); res(); }, () => { window.clearTimeout(to); res(); }); });
    decoded.set(url, pr);
  }
  return pr;
};

/* Clip as a slide background: poster until it plays. always = the cover clip runs continuously from page load (muted loop autoplay),
   also behind the crossfade when coming back to it; otherwise (slide 2) it plays from 0 only while its slide is current or still fading out.
   Reduced motion = poster only. */
function SlideVideo({ src, poster, active, always, warm }: { src: string; poster?: string; active: boolean; always?: boolean; warm?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.autoplay = false; v.pause(); try { v.currentTime = 0; } catch {} return; }
    if (always) { v.play().catch(() => {}); return; }
    if (active) { if (v.currentTime > 0.2) v.currentTime = 0; v.play().catch(() => {}); } else { v.pause(); if (v.currentTime > 0.2) { try { v.currentTime = 0; } catch {} } }   // rewound while fully hidden, so it starts from its first frame with no seek in sight
  }, [active, always]);
  return <video ref={ref} className="live-video" src={src} poster={poster} muted loop playsInline autoPlay={always} preload={always || warm ? "auto" : "metadata"} aria-hidden="true" tabIndex={-1} />;
}

export default function LiveCarousel({ c, intro }: { c: LiveCarouselCopy; intro?: LiveCarouselIntro }) {
  const bars = HOME_CAROUSEL_LOOK !== "classic";
  const projected = HOME_CAROUSEL_LOOK === "projected";
  const [xf] = useState<{ from: number; k: number } | null>(null);   // projected look: plain crossfade (old photo fades out over the new one)
  const slides: Slide[] = intro ? STORY : PHOTOS;   // story mode opens on the winter / "The Pearl" clip; its question sentence is no longer shown (Erik, 2026-12-07), the picture stays
  const track = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  if (slides[0]?.poster) preload(slides[0].poster, { as: "image", fetchPriority: "high" });   // the cover poster is requested with the HTML, so the first paint already has a picture
  const [coverReady, setCoverReady] = useState(false);   // the cover poster is decoded: only then does the cover text begin its fade
  const [warm, setWarm] = useState(false);               // the cover is settled: the rest of the slides may load now
  const readyP = useRef(new Map<number, Promise<void>>()), readyDone = useRef(new Set<number>());
  /* readyOf(i): resolves when slide i can be shown whole: photo (or video poster) fetched and decoded, in the real <img> too. Cached per slide. */
  const readyOf = useCallback((i: number) => {
    let pr = readyP.current.get(i);
    if (pr) return pr;
    const s = slides[i];
    const work = (async () => {
      const jobs: Promise<void>[] = [];
      if (s.src && !s.video) jobs.push(decodeUrl(s.src));
      if (s.poster) jobs.push(decodeUrl(s.poster));
      const el = track.current?.children[i]?.querySelector<HTMLImageElement>(".live-photo img");
      if (el) { el.loading = "eager"; jobs.push(el.decode().then(() => {}, () => {})); }
      await Promise.all(jobs);
    })();
    pr = Promise.race([work, new Promise<void>((r) => window.setTimeout(r, READY_TIMEOUT_MS))]).then(() => { readyDone.current.add(i); });
    readyP.current.set(i, pr);
    return pr;
  }, [slides]);
  const [cur, setCur] = useState(0);
  /* Cover first: its poster is decoded, then (after the cover clip can play, or 2.5 s at most) the other slides are fetched in the background. */
  useEffect(() => {
    let dead = false;
    const cover = slides[0];
    const poster = cover.poster ? decodeUrl(cover.poster) : Promise.resolve();
    poster.then(() => { if (dead) return; readyDone.current.add(0); setCoverReady(true); });
    const v = track.current?.querySelector<HTMLVideoElement>("video.live-video");
    const go = () => { if (!dead) setWarm(true); };
    const t = window.setTimeout(go, 2500);
    const onPlay = () => { window.clearTimeout(t); window.setTimeout(go, 150); };
    if (v && v.readyState >= 3) onPlay(); else v?.addEventListener("canplay", onPlay, { once: true });
    return () => { dead = true; window.clearTimeout(t); v?.removeEventListener("canplay", onPlay); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /* Background warm-up, nearest first: next, previous, then the rest by distance. Restarts when the current slide changes. */
  useEffect(() => {
    if (!warm) return;
    let dead = false;
    const order = slides.map((_, i) => i).filter((i) => i !== cur).sort((a, b) => Math.abs(a - cur - 0.4) - Math.abs(b - cur - 0.4));
    (async () => { for (const i of order) { if (dead) return; await readyOf(i); } })();
    return () => { dead = true; };
  }, [warm, cur, readyOf, slides]);
  const [seen, setSeen] = useState(false);   // starts the slow fade-in of the text cover once the carousel is on screen
  useEffect(() => {
    const el = root.current;
    if (!el || seen || !coverReady) return;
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
  }, [seen, coverReady]);
  const water = HOME_CAROUSEL_TRANSITION === "water" && !projected;   // the projected look dissolves into the wall itself: no reflection band under it
  /* Water reflection: at most two layers (previous + current) are mounted so only the visible photo is requested; the older one is dropped after the crossfade. */
  const [layers, setLayers] = useState<number[]>([0]);
  const [ripple, setRipple] = useState(false);
  useEffect(() => {
    if (!water) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount/prop-sync state set; moving it would change timing or cause a hydration flash
    setLayers((l) => (l[l.length - 1] === cur ? l : [l[l.length - 1], cur]));
    const t = setTimeout(() => setLayers((l) => l.slice(-1)), 800);
    return () => clearTimeout(t);
  }, [cur, water]);
  /* feDisplacementMap on HTML content is unreliable in Safari/iOS (WebKit): there the reflection stays a plain mirrored, softly blurred fade. */
  useEffect(() => {
    const ua = navigator.userAgent;
    const ios = /iP(hone|ad|od)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const safari = /^((?!chrome|chromium|android|crios|fxios).)*safari/i.test(ua);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount/prop-sync state set; moving it would change timing or cause a hydration flash
    setRipple(!ios && !safari);
  }, []);
  const n = slides.length;
  const label = (i: number) => (intro?.slide ?? c.dot).replace("{n}", String(i + 1)).replace("{total}", String(n));

  const [leaving, setLeaving] = useState<number | null>(null);   // the slide that is fading out underneath the new one
  const [reduce, setReduce] = useState(false);
  const curRef = useRef(0), lockUntil = useRef(0), pending = useRef<number | null>(null), timer = useRef(0), reduceRef = useRef(false);
  const goRef = useRef<(i: number) => void>(() => {});
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => { reduceRef.current = mq.matches; setReduce(mq.matches); };
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  /* One move at a time: a click, key or swipe during a fade is remembered (the latest wins) and played right after, so there are no half-states. */
  // eslint-disable-next-line react-hooks/refs -- ref is read in an event/animation callback, not for rendered output
  goRef.current = (i: number) => {
    const j = Math.max(0, Math.min(n - 1, i));
    const now = performance.now();
    if (now < lockUntil.current) { pending.current = j; return; }
    const from = curRef.current;
    if (j === from) return;
    if (!readyDone.current.has(j)) {   // not decoded yet: hold the current slide (nothing moves, no text first), then play the move
      lockUntil.current = Number.MAX_SAFE_INTEGER;
      readyOf(j).then(() => { lockUntil.current = 0; const p = pending.current ?? j; pending.current = null; goRef.current(p); });
      return;
    }
    curRef.current = j; setCur(j); setLeaving(from);
    const dur = reduceRef.current ? REDUCED_MS : XFADE_MS;
    lockUntil.current = now + dur;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setLeaving(null);
      const p = pending.current; pending.current = null;
      if (p !== null && p !== curRef.current) goRef.current(p);
    }, dur);
  };
  const goTo = useCallback((i: number) => goRef.current(i), []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  /* Swipe / drag (weighted: a decisive horizontal drag moves one slide, with the same slow fade) and trackpad flicks. */
  const drag = useRef<{ x: number; y: number } | null>(null), swiped = useRef(false), wheelUntil = useRef(0);
  const onDown = (e: React.PointerEvent) => { if (e.button === 0 || e.pointerType !== "mouse") drag.current = { x: e.clientX, y: e.clientY }; swiped.current = false; };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current; drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped.current = true; goTo(curRef.current + (dx < 0 ? 1 : -1)); }
  };
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) < 24 || Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.5) return;
    const now = performance.now();
    if (now < wheelUntil.current) return;
    wheelUntil.current = now + XFADE_MS + WHEEL_COOLDOWN_MS;
    goTo(curRef.current + (e.deltaX > 0 ? 1 : -1));
  };

  /* AUTOPLAY (story mode): after AUTOPLAY_MS the next slide follows by itself, the last loops to the first. The bar of the current slide fills over that time.
     Paused while the pointer is over the carousel, while the tab is hidden, and with reduced motion. Any manual move restarts the clock (cur changes). */
  const [hover, setHover] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  useEffect(() => {
    const f = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);
  const playing = !!intro && !hover && !tabHidden && !reduce && coverReady;
  const left = useRef(AUTOPLAY_MS);   // time left on the current slide (survives a pause, so the bar and the move stay in step)
  useEffect(() => { left.current = AUTOPLAY_MS; }, [cur]);
  useEffect(() => {
    if (!playing) return;
    const t0 = performance.now();
    const t = window.setTimeout(() => goRef.current(cur >= n - 1 ? 0 : cur + 1), Math.max(0, left.current));
    return () => { window.clearTimeout(t); left.current -= performance.now() - t0; };
  }, [playing, cur, n]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(cur - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goTo(cur + 1); }
  };

  return (
    <div ref={root} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} className={`live-carousel${intro && !playing ? " is-paused" : ""}${seen ? " is-seen" : ""}${coverReady ? " is-cover-ready" : ""}${intro ? " live-carousel--story" : ""}${bars ? " live-carousel--bars" : ""}${projected ? " live-carousel--projected" : ""}${HOME_CAROUSEL_ANALOG ? " live-carousel--analog" : ""}`} role="region" aria-roledescription="carousel" aria-label={c.label} onKeyDown={onKey} onWheel={onWheel} style={{ ["--lc-xfade" as string]: `${reduce ? REDUCED_MS : XFADE_MS}ms`, ["--lc-ease" as string]: EASE, ["--lc-settle" as string]: reduce ? "1" : String(SETTLE_SCALE), ["--lc-settle-ms" as string]: `${SETTLE_MS}ms`, ["--lc-cap-delay" as string]: `${CAP_DELAY_MS}ms`, ["--lc-cap" as string]: `${reduce ? REDUCED_MS : CAP_MS}ms`, ["--lc-drift" as string]: reduce ? "0px" : `${CAP_DRIFT_PX}px`, ["--lc-cap-out" as string]: `${CAP_OUT_MS}ms`, ["--lc-bar" as string]: `${reduce ? REDUCED_MS : BAR_MS}ms` }}>
      {projected && xf && <div key={xf.k} className="live-xfade" aria-hidden="true"><Image src={slides[xf.from].src} alt="" fill sizes="100vw" /></div>}
      {bars && intro && <style>{`@keyframes lc-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}.live-carousel--story .live-bar.is-now::after{animation:lc-fill ${AUTOPLAY_MS}ms linear forwards;transition:none}.live-carousel--story.is-paused .live-bar.is-now::after{animation-play-state:paused}`}</style>}
      {bars && (
        <div className="live-bars">
          {slides.map((p, i) => (
            <button type="button" key={`${p.src}-${i}`} className={`live-bar${i < cur ? " is-on" : ""}${i === cur ? " is-now" : ""}`} aria-label={label(i)} aria-current={i === cur ? "true" : undefined} onClick={() => goTo(i)} />
          ))}
        </div>
      )}
      {bars && <div className="sr-only" aria-live="polite" aria-atomic="true">{label(cur)}</div>}
      <div className="live-track" ref={track} onPointerDown={onDown} onPointerUp={onUp} onClickCapture={(e) => { if (swiped.current) { e.preventDefault(); e.stopPropagation(); swiped.current = false; } }}>
        {slides.map((p, i) => {
          const text = intro ? (p.cover ? intro.cover : intro.lines[i - 1]) : undefined;   // the cover carries the question again (Erik, 2026-12-07)
          const cap = !!(intro && (text || p.place || p.link));
          return (
            <div className={`live-slide${p.cover && !p.src ? " live-slide--textcover" : ""}${cap ? " live-slide--cap" : ""}${i === cur ? " is-cur" : ""}${i === leaving ? " is-leaving" : ""}`} key={`${p.src}-${i}`} role="group" aria-roledescription="slide" aria-label={label(i)}>
              <div className="live-photo">
              {p.video && <SlideVideo src={p.video} poster={p.poster} active={i === cur || i === leaving} always={p.always} warm={warm} />}
              {p.src && !p.video && <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1500px) 1400px, 100vw" unoptimized priority={i === 0} loading={i === 0 ? undefined : warm ? "eager" : "lazy"} style={p.pos ? { objectPosition: p.pos } : undefined} />}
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
                  {(p.link === "about" || p.link === "story" || p.link === "storyFull") && intro.href && <Link href={intro.href} className="live-more">{intro.links[p.link]}</Link>}
                  {p.link === "concerts" && <Link href={intro.hrefConcerts} className="live-more">{intro.links.concerts}</Link>}
                  {p.link === "contact" && <Link href={intro.hrefContact} className="live-more">{intro.links.contact ?? "Get in touch"}</Link>}
                  {(p.link === "show" || p.link === "song") && <Link href={`${intro.hrefContact}${HREF[p.link]}`} className="live-more">{intro.links[p.link]}</Link>}   {/* the booking sheet lives on the Contact page (2026-12-07) */}
                  {p.link === "sync" && <a href={HREF.sync} className="live-more">{intro.links.sync}</a>}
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
