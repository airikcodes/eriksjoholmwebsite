"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HERO_INNER_RE } from "@/lib/hero-routes";
import { SUBDOMAIN_HOSTS } from "@/lib/subdomain-routes";

// The hero reel v18 (149 s, 15 chunks of 10 s, each played once in order, fades to white = loop) exists in three cuts of the
// SAME edit, all with the ERIK|SJØHOLM wordmark burned in at the centre of the frame:
//   m18-NN   16:9 (1920x1080)  wide screens
//   m18t-NN  3:4  (1080x1440)  tablets / squarish windows   (every clip reframed around him, Working_Reel/portrait)
//   m18p-NN  9:16 (810x1440)   phones                        (same)
// 2026-12-09 QA: portrait screens used to get the 16:9 cut cropped with object-position following his face. That slid the
// burned-in wordmark sideways with every shot and cut it off at the screen edge (on a 390 px phone it was clipped in most
// shots). The portrait cuts keep the wordmark centred and him in frame, so each screen now gets the cut made for it.
// (The face-follow version is in PersistentBackground.tsx.bak_qa1209_prevariants.)
// 2026-12-09 evening: v21 "alive" (64 s, 7 chunks: m21-NN, m21t-NN, m21p-NN, built by Working_Reel/v21_alive/v21_site.py) replaces v18 on
// staging. Same intro and wordmark as v18, so the intro timings and first stills below still apply. Back to v18: REEL = "m18", CHUNKS = 15.
const REEL = "m22";
const CHUNKS = 6;
type ReelSet = "" | "t" | "p";
const screenSet = (): ReelSet => {
  const r = window.innerWidth / window.innerHeight;
  return r >= 1.3 ? "" : r < 0.66 ? "p" : "t";
};
const isPortrait = () => screenSet() !== "";
// The reel opens on its own white intro (name unfolding, then a striped reveal). Wide screens play it. Portrait screens
// open straight on the first shot (Erik, 2026-12-09); set PORTRAIT_PLAYS_INTRO to true to play the portrait cut's own intro there too.
const INTRO_END_S = 7.5;            // 16:9 cut
const PORTRAIT_INTRO_END_S = 7.0;   // 3:4 and 9:16 cuts (their reveal is over by ~6.8 s)
const PORTRAIT_PLAYS_INTRO = true;
// Where chunk i starts on this screen (seconds), and until when the white intro runs (0 = no intro shown).
const startFor = (i: number) => (i === 0 && isPortrait() && !PORTRAIT_PLAYS_INTRO ? PORTRAIT_INTRO_END_S : 0);
const introEnd = () => (isPortrait() ? (PORTRAIT_PLAYS_INTRO ? PORTRAIT_INTRO_END_S : 0) : INTRO_END_S);
// The #t= fragment makes the browser open the file at that point, so skipped intro frames are never decoded or shown.
const srcFor = (i: number) => {
  const st = startFor(i);
  return `/videos/montage/${REEL}${screenSet()}-${String(i).padStart(2, "0")}.mp4${screenSet() ? "?v=2" : ""}${st ? `#t=${st}` : ""}`;   // ?v=2: the 3:4 and 9:16 files were re-rendered (soft-door intro) under the same names; videos are cached for a year (immutable), so the address changes instead
};

// Stills (fallback under the video). The first one is the exact frame the reel shows when it starts on a portrait screen
// (ffmpeg frame of chunk 0; one per cut, picked by aspect ratio in globals.css .bg-still-first), so still -> video does not jump.
const images = [
  "/images/bg/hero-m18-first.jpg",
  "/images/bg/bg-02.jpg",
  "/images/bg/bg-03.jpg",
  "/images/bg/bg-04.jpg",
  "/images/bg/bg-05.jpg",
];

const CYCLE_MS = 30_000;       // image fallback only (mobile / no video)
const FADE_S   = 0.12;         // 2026-12-07: hard cut (Es Devlin style), no crossfade: the next clip starts this long before the current one ends
const LOCALE_HOME_RE = /^\/([a-z]{2})?\/?$/;
// Driven by --bg-filter (globals.css) so the light theme can brighten the media.
// Dark default there is brightness(0.85) contrast(0.92) saturate(1).
const bgFilter = "var(--bg-filter, brightness(0.85) contrast(0.92) saturate(1))";

// ── Icons ────────────────────────────────────────────────────────────────────

function IconSoundOff() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function IconSoundOn() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

const glassBtn: React.CSSProperties = {
  width: "44px", height: "44px", borderRadius: "50%",
  background: "rgba(var(--page-rgb),0.6)",
  border: "1px solid rgba(200,146,42,0.45)",
  color: "var(--accent-ink)",
  display: "flex", alignItems: "center", justifyContent: "center",
  cursor: "pointer",
  backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
  flexShrink: 0,
  transition: "background 180ms ease, border-color 180ms ease, opacity 180ms ease",
};

// ── Component ─────────────────────────────────────────────────────────────────
//
// Two layers always in the DOM:
//  1. Image layer   — renders immediately, cycles as fallback/under-layer
//  2. Video layer   — opacity 0 → 1 once the first video fires `playing`
//
// This eliminates the hard DOM swap between "image mode" and "video mode"
// that previously caused a flash on desktop. The image and first video share
// the same scene so the opacity crossfade is imperceptible.
//
// Two-slot video approach: slot A plays, slot B preloads next. On each
// 30-second cycle they swap roles and the outgoing slot loads the one after.

export default function PersistentBackground({ host = "" }: { host?: string }) {
  const pathname = usePathname();
  // On sync.eriksjoholm.com / storyteller.eriksjoholm.com, proxy.ts rewrites
  // "/" to "/en/sync" etc. internally, but that's transparent to the browser —
  // usePathname() still reports "/", which would otherwise match
  // LOCALE_HOME_RE and wrongly trigger the homepage's video background on
  // those subdomains. Treat any subdomain host as never-home, full stop.
  const isSubdomain = SUBDOMAIN_HOSTS.has(host.split(":")[0]);
  const isHome   = !isSubdomain && (LOCALE_HOME_RE.test(pathname) || HERO_INNER_RE.test(pathname));   // 2026-12-10: inner pages share the hero

  const [imgIdx, setImgIdx]      = useState(0);
  const [flip, setFlip]          = useState(false); // false = slot A active, true = slot B active
  const [reducedMotion, setRM]   = useState(false);
  const [videoReady, setReady]   = useState(false); // true once first video fires `playing`
  const [muted, setMuted]        = useState(true);
  const [volume, setVolume]      = useState(0.6);
  const [sunVideo, setSunVideo]  = useState(false); // the sun is showing a video: it takes over the sound
  // 2026-12-12: iPhone/iPad (every browser there is WebKit) do not composite a <video> under mix-blend-mode, so the hero showed only the
  // page colour (blank cream) on iOS. The darken blend (white clamp) is therefore desktop/Android only; set after mount to keep hydration equal.
  const [blendOk, setBlendOk]    = useState(false);
  useEffect(() => {
    const ua = navigator.userAgent;
    const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBlendOk(!ios);
  }, []);

  const slotA        = useRef<HTMLVideoElement>(null);
  const slotB        = useRef<HTMLVideoElement>(null);
  const idxRef       = useRef(0);
  const mutedRef     = useRef(true);
  const volumeRef    = useRef(0.6);
  const videoEnabled = useRef(false); // true only on desktop + fast connection
  const flipRef      = useRef(false); // mirrors `flip` for use in media event handlers
  const advancing    = useRef(false);
  const sunVideoRef  = useRef(false);
  const reducedMotionRef = useRef(false);
  const fadeFrom     = useRef<HTMLVideoElement | null>(null); // outgoing slot while crossfading (for the mirror)
  const swapAt       = useRef(0);
  const mirrorRef    = useRef<HTMLCanvasElement>(null);
  const setRef       = useRef<ReelSet>("");   // which cut the idle slot was preloaded from

  useEffect(() => { mutedRef.current  = muted;  }, [muted]);
  useEffect(() => { volumeRef.current = volume; }, [volume]);
  useEffect(() => { sunVideoRef.current = sunVideo; }, [sunVideo]);
  useEffect(() => { reducedMotionRef.current = reducedMotion; }, [reducedMotion]);

  // Detect capabilities; kick off initial playback. Depends on isHome: the <video> elements only exist on the
  // home page (they are unmounted everywhere else), so coming back to the home page from another page gives
  // brand-new, empty elements. The sources must be loaded again then, and the state reset when leaving, or the
  // landing page shows only the stills (bug reported 2026-12-05).
  useEffect(() => {
    if (!isHome) {
      videoEnabled.current = false;
      idxRef.current = 0;
      flipRef.current = false;
      advancing.current = false;
      fadeFrom.current = null;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReady(false);
      setFlip(false);
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Deferred to the effect on purpose: matchMedia isn't available during SSR, and
    // setting this eagerly would make the client's first render disagree with the
    // server-rendered markup (hydration mismatch).
    setRM(mq.matches);
    const h = (e: MediaQueryListEvent) => setRM(e.matches);
    mq.addEventListener("change", h);

    // Video starts on desktop + fast connection. Re-checked on resize (a window that was narrow at load
    // and is widened later must still get the video) and retried on the first user gesture / tab focus
    // (autoplay can be refused until then), so the page doesn't stay stuck on the stills.
    const startVideo = () => {
      if (videoEnabled.current) {
        // the screen changed shape (rotation, window resized across a cut's range): the clip that is playing finishes,
        // the next one is preloaded again from the cut that fits now
        if (setRef.current !== screenSet() && !advancing.current) {
          setRef.current = screenSet();
          const idle = flipRef.current ? slotA.current : slotB.current;
          if (idle) { idle.src = srcFor((idxRef.current + 1) % CHUNKS); idle.load(); }
          // also swap the clip that is playing right now to the cut that fits, at the same point in the reel, so a window
          // dragged from narrow to wide (or back) never shows the wrong crop (a 9:16 cut blown up on a wide screen)
          const cur = flipRef.current ? slotB.current : slotA.current;
          if (cur && cur.src) {
            const t0 = cur.currentTime, wasPlaying = !cur.paused;
            const i0 = idxRef.current;
            cur.src = srcFor(i0).split("#")[0];
            const onMeta = () => {
              cur.removeEventListener("loadedmetadata", onMeta);
              let t = t0;
              if (i0 === 0 && isPortrait() && !PORTRAIT_PLAYS_INTRO && t < PORTRAIT_INTRO_END_S) t = PORTRAIT_INTRO_END_S;
              try { cur.currentTime = t; } catch {}
              if (wasPlaying) cur.play().catch(() => {});
            };
            cur.addEventListener("loadedmetadata", onMeta);
            cur.load();
          }
        }
        const act = flipRef.current ? slotB.current : slotA.current;
        if (act && act.paused && act.src && window.scrollY <= window.innerHeight * 1.05) act.play().catch(() => {});
        return;
      }
      const conn    = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      const isSlow   = conn?.saveData || ['slow-2g', '2g'].includes(conn?.effectiveType ?? '');
      if (isSlow) return;   // phones and tablets get the video too (the same horizontal clips, cropped around him); only data-saver / 2g stay on the stills
      videoEnabled.current = true;
      setRef.current = screenSet();
      const a = slotA.current;
      const b = slotB.current;

      if (a) {
        a.src    = srcFor(0);
        a.muted  = true;
        a.volume = volumeRef.current;
        a.load();
        a.play().catch(() => {});

        // Fade in the video layer only once the video is actually playing.
        // Using `playing` (not `canplay`) ensures autoplay-blocked devices
        // stay on the image slideshow rather than fading in a paused frame.
        // On portrait it must also be past the intro, or a white intro frame would flash while the layer fades in.
        // 2026-12-12: fade the video layer in only once time is really advancing and a frame has been presented
        // (iOS can fire `playing` and still paint nothing). Until then the dark still stays on top.
        let t0 = -1;
        const onPlaying = () => {
          if (a.paused) return;
          if (idxRef.current === 0 && a.currentTime < startFor(0) - 0.05) return;
          if (t0 < 0) { t0 = a.currentTime; return; }
          if (a.currentTime - t0 < 0.25 || a.readyState < 3) return;
          const go = () => {
            setReady(true);
            a.removeEventListener('playing', onPlaying);
            a.removeEventListener('timeupdate', onPlaying);
          };
          const v = a as HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => number };
          if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(go); else go();
        };
        a.addEventListener('playing', onPlaying);
        a.addEventListener('timeupdate', onPlaying);
      }

      if (b) {
        b.src    = srcFor(1);
        b.muted  = true;
        b.volume = volumeRef.current;
        b.load();
      }
    };
    startVideo();
    // Stills are the fallback only: on wide screens they stay hidden (globals.css) so the white intro is not preceded by a
    // photo. They are let through when the video is not going to play (data-saver / 2g) or has not started after 4 s.
    const root = document.documentElement;
    if (!videoEnabled.current) root.setAttribute("data-stills", "");
    const stillsTimer = window.setTimeout(() => {
      const a = slotA.current;
      if (!a || a.paused || a.readyState < 2) root.setAttribute("data-stills", "");
    }, 4000);
    const retry = () => startVideo();
    window.addEventListener("resize", retry);
    window.addEventListener("pointerdown", retry);
    document.addEventListener("visibilitychange", retry);

    return () => {
      window.clearTimeout(stillsTimer);
      root.removeAttribute("data-stills");
      mq.removeEventListener("change", h);
      window.removeEventListener("resize", retry);
      window.removeEventListener("pointerdown", retry);
      document.removeEventListener("visibilitychange", retry);
    };
  }, [isHome]);

  // ── Video sequence ─────────────────────────────────────────────────────────
  // Each clip plays ONCE, straight through (no `loop`, no restart), in the order of `videos`.
  // Shortly before the active clip ends the other slot (already preloaded with the next clip)
  // starts playing and the two crossfade (.bg-slide opacity transition). The slot that just
  // faded out is then loaded with the clip after that. With 12 clips the same clip can never
  // follow itself; after the last clip the sequence starts again from the first.
  const advance = () => {
    if (advancing.current) return;
    advancing.current = true;
    const f = flipRef.current;
    const incoming = f ? slotA.current : slotB.current;
    const outgoing = f ? slotB.current : slotA.current;
    const nextIdx = (idxRef.current + 1) % CHUNKS;
    idxRef.current = nextIdx;
    fadeFrom.current = outgoing;
    // eslint-disable-next-line react-hooks/purity -- timestamp stored in a ref inside an event handler, not used for render
    swapAt.current = performance.now();
    if (incoming) {
      incoming.muted  = mutedRef.current || sunVideoRef.current;
      incoming.volume = volumeRef.current;
      // Back at the first clip: portrait screens skip the white intro here too (the slot was preloaded at that point, see below)
      const start = startFor(nextIdx);
      if (Math.abs(incoming.currentTime - start) > 0.05) incoming.currentTime = start;
      incoming.play().catch(() => {});
    }
    // wide screens: the intro flag goes on at the cut itself, not a timeupdate later (the page title would sit on the white for a moment)
    if (nextIdx === 0 && introEnd() > 0) document.documentElement.setAttribute("data-intro", "on");
    flipRef.current = !f;
    setFlip(!f);
    window.setTimeout(() => {
      if (outgoing) {
        outgoing.pause();
        outgoing.muted = true;
        setRef.current = screenSet();
        outgoing.src = srcFor((nextIdx + 1) % CHUNKS);
        outgoing.load();
      }
      fadeFrom.current = null;
      advancing.current = false;
    }, (FADE_S + 0.3) * 1000);
  };

  // Called from timeupdate / ended on both slots; only the active slot may advance.
  const onVideoTime = (slot: "a" | "b") => (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (!videoEnabled.current || reducedMotionRef.current) return;
    if ((slot === "b") !== flipRef.current) return;
    const v = e.currentTarget;
    // The reel opens with its own white intro (name unfolds on white, then an iris reveal): while it plays,
    // the page hides its own hero title, vignette and filters so the white stays pure (see globals.css [data-intro]).
    {
      const root = document.documentElement;
      const want = idxRef.current === 0 && v.currentTime < introEnd() ? "on" : "off";
      if (root.getAttribute("data-intro") !== want) root.setAttribute("data-intro", want);
    }
    // eslint-disable-next-line react-hooks/refs -- ref is read in an event/animation callback, not for rendered output
    if (v.ended || (v.duration > 0 && v.duration - v.currentTime <= FADE_S)) advance();
  };

  // ── Intro-skip guard ─────────────────────────────────────────────────────────
  // Where the first clip opens past the white intro (portrait screens), the #t= fragment already starts it there. This is
  // only the safety net for a browser that ignores the fragment: it must never show an intro frame.
  const focusX = useRef(0.5);   // horizontal object-position of the video (always centred now); the water mirror reads it
  useEffect(() => {
    if (!isHome) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!videoEnabled.current || idxRef.current !== 0) return;
      const v = flipRef.current ? slotB.current : slotA.current;
      const st = startFor(0);
      if (v && st > 0 && v.readyState >= 1 && !v.seeking && v.currentTime < st - 0.05) { try { v.currentTime = st; } catch {} }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isHome]);

  // Image fallback (mobile / slow connections / video blocked): advance the still every 30 s
  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => setImgIdx((i) => i + 1), CYCLE_MS);
    return () => clearInterval(id);
  }, [reducedMotion]);

  // Keep active video slot in sync with sound controls
  useEffect(() => {
    if (!videoEnabled.current) return;
    const active = flip ? slotB.current : slotA.current;
    if (!active) return;
    active.muted  = muted || sunVideo;
    active.volume = volume;
  }, [muted, volume, flip, sunVideo]);

  // Share the sound state with the sun (components/SunOrb.tsx): one mute button, one volume.
  useEffect(() => {
    (window as unknown as { __bgAudio?: unknown }).__bgAudio = { muted, volume };
    window.dispatchEvent(new CustomEvent("bg-audio", { detail: { muted, volume } }));
  }, [muted, volume]);
  useEffect(() => {
    const on = (e: Event) => setSunVideo(!!(e as CustomEvent).detail?.on);
    window.addEventListener("sun-video", on);
    return () => window.removeEventListener("sun-video", on);
  }, []);

  // The video lives in the hero only: pause it once the hero has scrolled out of view, resume when it is back.
  useEffect(() => {
    if (!isHome) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const away = window.scrollY > window.innerHeight * 1.05;
      const a = slotA.current, b = slotB.current;
      if (away) { a?.pause(); b?.pause(); return; }
      if (!videoEnabled.current || document.hidden) return;
      const act = flipRef.current ? b : a;
      if (act && act.paused && act.src) act.play().catch(() => {});
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [isHome]);

  // ── Water mirror of the video ──────────────────────────────────────────────
  // The bottom strip of the hero video (as much as the water band is tall) is drawn flipped into a small
  // low-res canvas that sits in the water band (same band as components/WaterReflection.tsx), softened and
  // fading with depth by CSS. ~20 fps, a ~480 px wide canvas, paused when the tab is hidden or the hero has
  // scrolled away. During a crossfade the outgoing clip is drawn underneath so the mirror fades like the video.
  useEffect(() => {
    if (!isHome || reducedMotion || !videoReady) return;
    if (document.documentElement.hasAttribute("data-bottom")) return;   // BOTTOM_MODE "blur": no video mirror
    const cv = mirrorRef.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    let raf = 0, last = 0;
    const draw = (v: HTMLVideoElement | null, alpha: number) => {
      if (!v || v.readyState < 2 || !v.videoWidth || alpha <= 0) return;
      const vw = window.innerWidth, vh = window.innerHeight;
      const bandPx = cv.getBoundingClientRect().height;
      const sc = Math.max(vw / v.videoWidth, vh / v.videoHeight);      // object-fit: cover
      const offY = (vh - v.videoHeight * sc) / 2, offX = (vw - v.videoWidth * sc) * focusX.current;   // object-position x follows the crop
      const sx = -offX / sc, sw = vw / sc;
      const sh = bandPx / sc, sy = (vh - bandPx - offY) / sc;
      ctx.save();
      ctx.globalAlpha = alpha * 0.6;   // the reflection is fainter than the video; the dark CSS base shows through
      ctx.translate(0, cv.height); ctx.scale(1, -1);                    // flip about the waterline
      ctx.drawImage(v, sx, Math.max(0, sy), sw, sh, 0, 0, cv.width, cv.height);
      ctx.restore();
    };
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (t - last < 50 || document.hidden) return;
      last = t;
      // The band is fixed at the bottom of the viewport: it shows the video's reflection while the hero is at the
      // bottom edge, then fades out and the page-copy reflection (WaterReflection) takes over.
      const fade = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.3));
      cv.style.opacity = String(fade);
      if (fade <= 0) return;
      const rect = cv.getBoundingClientRect();
      const w = 480, h = Math.max(24, Math.round(w * rect.height / Math.max(1, rect.width)));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      ctx.clearRect(0, 0, cv.width, cv.height);
      const active = flipRef.current ? slotB.current : slotA.current;
      const p = Math.min(1, (performance.now() - swapAt.current) / (FADE_S * 1000));
      if (fadeFrom.current && p < 1) { draw(fadeFrom.current, 1); draw(active, p); }
      else draw(active, 1);
      // fade the reflection out towards the bottom of the band: erase progressively, revealing the dark base
      const g = ctx.createLinearGradient(0, 0, 0, cv.height);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.45, "rgba(0,0,0,0.35)"); g.addColorStop(1, "rgba(0,0,0,1)");
      ctx.save(); ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height); ctx.restore();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isHome, reducedMotion, videoReady]);

  // ── Render ────────────────────────────────────────────────────────────────

  if (!isHome) return null;

  // 2026-12-12: Reduce Motion (common on iPhones) used to give an empty beige block with no name (the name is burned into the
  // reel and its first frame). Now: no video, but the still frame with the name, on every screen shape.
  if (reducedMotion) {
    return (
      <div className="bg-slideshow" style={{ overflow: "clip" }} aria-hidden="true">
        <div className="bg-slide bg-still-first active" style={{ transition: "none", animation: "none", filter: bgFilter }} />
      </div>
    );
  }

  const videoStyle: React.CSSProperties = {
    position: "absolute", inset: 0,
    width: "100%", height: "100%",
    objectFit: "cover",
    filter: bgFilter,
  };

  const iIdx = imgIdx % images.length;

  return (
    <>
      <div className="bg-slideshow" style={{ overflow: "clip" }}>

        {/* ── Layer 1: image slideshow ───────────────────────────────────────
            Always visible. Cycles until the video layer takes over.
            Ken Burns animation stops automatically once videoReady, since
            only the active slide gets the animation class.                */}
        {images.map((src, i) => (
          <div
            key={src}
            className={`bg-slide${i === 0 ? " bg-still-first" : ""}${(!videoReady && i === iIdx) || (videoReady && i === 0) ? " active" : ""}`}
            style={i === 0 ? { filter: bgFilter } : { backgroundImage: `url(${src})`, filter: bgFilter }}
          />
        ))}

        {/* ── Layer 2: video slots ───────────────────────────────────────────
            Fades in over 1.5 s once the first video starts playing.
            The two slots crossfade between themselves using .bg-slide.active. */}
        <div
          aria-hidden="true"
          style={{
            position:   "absolute",
            inset:      0,
            opacity:    videoReady ? 1 : 0,
            transition: "opacity 0.3s ease-in-out",
            background: blendOk ? "#FCFAF6" : "transparent",   // page colour (--page-rgb 252,250,246): with mix-blend-mode:darken on the slides below, the reel's near-white (encodes ~254,252,248) clamps to exactly the page white, so no seam to section two (Erik 2026-12-11). Hard cut between clips stays: slides switch without a transition
          }}
        >
          <div className={`bg-slide video-slide${!flip ? " active" : ""}`} style={{ transition: "none", ...(blendOk ? { mixBlendMode: "darken" as const } : {}) }}>
            <video ref={slotA} muted playsInline aria-hidden="true" preload="auto" style={videoStyle}
              onTimeUpdate={onVideoTime("a")} onEnded={onVideoTime("a")} />
          </div>
          <div className={`bg-slide video-slide${flip ? " active" : ""}`} style={{ transition: "none", ...(blendOk ? { mixBlendMode: "darken" as const } : {}) }}>
            <video ref={slotB} muted playsInline aria-hidden="true" preload="auto" style={videoStyle}
              onTimeUpdate={onVideoTime("b")} onEnded={onVideoTime("b")} />
          </div>
        </div>

      </div>

      {/* Water mirror of the video's lower edge — see the effect above; styled by .bg-mirror in globals.css */}
      <canvas ref={mirrorRef} aria-hidden="true" className="bg-mirror" />

      {/* Vignette — colour comes from globals.css so the light theme can swap it */}
      <div aria-hidden="true" className="bg-vignette" style={{
        position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
      }} />

      {/* Cream wash — opacity is --wash-a (0 in dark, up to 0.55 in light/auto) */}
      <div aria-hidden="true" className="bg-wash" style={{
        position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
      }} />

      {/* Sound controls — only shown once video is playing */}
      {/* 2026-12-09 QA: the mute button belongs to the hero video. Below the hero the video is paused, so the button no longer floats over
          the page there (it stays while the sun is playing a video, which uses the same button). Inline: globals.css edits are not hot-reloaded. */}
      <style>{`html[data-home][data-past-hero] .bg-sound:not([data-sun="1"]){opacity:0 !important;visibility:hidden;pointer-events:none}`}</style>
      {videoReady && (
        <div role="group" aria-label="Background controls" className="bg-sound" data-sun={sunVideo ? "1" : "0"} style={{
          position: "fixed",
          bottom: "max(1.5rem, calc(env(safe-area-inset-bottom, 0px) + 0.75rem))",
          right:  "max(1.5rem, env(safe-area-inset-right, 0px))",
          zIndex: 50,
          display: "flex", alignItems: "center", gap: "0.5rem",
        }}>
          {!muted && (
            <input
              type="range" min="0" max="1" step="0.05" value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              style={{ width: "72px", accentColor: "var(--accent-ink)", cursor: "pointer" }}
            />
          )}
          <button
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute background video" : "Mute background video"}
            style={glassBtn}
          >
            {muted ? <IconSoundOff /> : <IconSoundOn />}
          </button>
        </div>
      )}
    </>
  );
}
