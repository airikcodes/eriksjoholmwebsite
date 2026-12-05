"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SUBDOMAIN_HOSTS } from "@/lib/subdomain-routes";

// Play order (each clip once, never the same clip twice in a row). Chosen by looking at the frames:
// 04 + 09 + 03 are WIDE shots of the whole stage (04 first: whole stage, him small beside his guitar;
// 09 he arrives; 03 he walks/steps across), then medium shots, then the close-ups last.
const videos = [
  "/videos/glenn/glenn-04.mp4",
  "/videos/glenn/glenn-09.mp4",
  "/videos/glenn/glenn-03.mp4",
  "/videos/glenn/glenn-07.mp4",
  "/videos/glenn/glenn-10.mp4",
  "/videos/glenn/glenn-12.mp4",
  "/videos/glenn/glenn-11.mp4",
  "/videos/glenn/glenn-02.mp4",
  "/videos/glenn/glenn-01.mp4",
  "/videos/glenn/glenn-08.mp4",
  "/videos/glenn/glenn-05.mp4",
  "/videos/glenn/glenn-06.mp4",
];

const images = [
  "/images/bg/hero-wide.jpg",   // = frame of the first (wide) clip, so there is no close-up flash before the video
  "/images/bg/bg-02.jpg",
  "/images/bg/bg-03.jpg",
  "/images/bg/bg-04.jpg",
  "/images/bg/bg-05.jpg",
];

const CYCLE_MS = 30_000;       // image fallback only (mobile / no video)
const FADE_S   = 1.5;          // crossfade length; the next clip starts this long before the current one ends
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
  const isHome   = !isSubdomain && LOCALE_HOME_RE.test(pathname);

  const [imgIdx, setImgIdx]      = useState(0);
  const [flip, setFlip]          = useState(false); // false = slot A active, true = slot B active
  const [reducedMotion, setRM]   = useState(false);
  const [videoReady, setReady]   = useState(false); // true once first video fires `playing`
  const [muted, setMuted]        = useState(true);
  const [volume, setVolume]      = useState(0.6);
  const [sunVideo, setSunVideo]  = useState(false); // the sun is showing a video: it takes over the sound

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
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRM(mq.matches);
    const h = (e: MediaQueryListEvent) => setRM(e.matches);
    mq.addEventListener("change", h);

    // Video starts on desktop + fast connection. Re-checked on resize (a window that was narrow at load
    // and is widened later must still get the video) and retried on the first user gesture / tab focus
    // (autoplay can be refused until then), so the page doesn't stay stuck on the stills.
    const startVideo = () => {
      if (videoEnabled.current) {
        const a = slotA.current;
        if (a && a.paused && a.src) a.play().catch(() => {});
        return;
      }
      const conn    = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      const isMobile = window.innerWidth < 768;
      const isSlow   = conn?.saveData || ['slow-2g', '2g'].includes(conn?.effectiveType ?? '');
      if (isMobile || isSlow) return;
      videoEnabled.current = true;
      const a = slotA.current;
      const b = slotB.current;

      if (a) {
        a.src    = videos[0];
        a.muted  = true;
        a.volume = volumeRef.current;
        a.load();
        a.play().catch(() => {});

        // Fade in the video layer only once the video is actually playing.
        // Using `playing` (not `canplay`) ensures autoplay-blocked devices
        // stay on the image slideshow rather than fading in a paused frame.
        const onPlaying = () => {
          setReady(true);
          a.removeEventListener('playing', onPlaying);
        };
        a.addEventListener('playing', onPlaying);
      }

      if (b) {
        b.src    = videos[1];
        b.muted  = true;
        b.volume = volumeRef.current;
        b.load();
      }
    };
    startVideo();
    const retry = () => startVideo();
    window.addEventListener("resize", retry);
    window.addEventListener("pointerdown", retry);
    document.addEventListener("visibilitychange", retry);

    return () => {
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
    const nextIdx = (idxRef.current + 1) % videos.length;
    idxRef.current = nextIdx;
    fadeFrom.current = outgoing;
    // eslint-disable-next-line react-hooks/purity -- timestamp stored in a ref inside an event handler, not used for render
    swapAt.current = performance.now();
    if (incoming) {
      incoming.muted  = mutedRef.current || sunVideoRef.current;
      incoming.volume = volumeRef.current;
      incoming.currentTime = 0;
      incoming.play().catch(() => {});
    }
    flipRef.current = !f;
    setFlip(!f);
    window.setTimeout(() => {
      if (outgoing) {
        outgoing.pause();
        outgoing.muted = true;
        outgoing.src = videos[(nextIdx + 1) % videos.length];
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
    // eslint-disable-next-line react-hooks/refs -- ref is read in an event/animation callback, not for rendered output
    if (v.ended || (v.duration > 0 && v.duration - v.currentTime <= FADE_S)) advance();
  };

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
      const offY = (vh - v.videoHeight * sc) / 2, offX = (vw - v.videoWidth * sc) / 2;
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

  if (reducedMotion) {
    return <div className="bg-solid" style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />;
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
            className={`bg-slide${!videoReady && i === iIdx ? " active" : ""}`}
            style={{ backgroundImage: `url(${src})`, filter: bgFilter }}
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
            transition: "opacity 1.5s ease-in-out",
          }}
        >
          <div className={`bg-slide video-slide${!flip ? " active" : ""}`}>
            <video ref={slotA} muted playsInline aria-hidden="true" preload="auto" style={videoStyle}
              onTimeUpdate={onVideoTime("a")} onEnded={onVideoTime("a")} />
          </div>
          <div className={`bg-slide video-slide${flip ? " active" : ""}`}>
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
      {videoReady && (
        <div role="group" aria-label="Background controls" style={{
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
