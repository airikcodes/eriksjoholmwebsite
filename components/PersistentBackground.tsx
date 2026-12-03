"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SUBDOMAIN_HOSTS } from "@/lib/subdomain-routes";

const videos = [
  "/videos/glenn/glenn-01.mp4",
  "/videos/glenn/glenn-02.mp4",
  "/videos/glenn/glenn-03.mp4",
  "/videos/glenn/glenn-04.mp4",
  "/videos/glenn/glenn-05.mp4",
  "/videos/glenn/glenn-06.mp4",
  "/videos/glenn/glenn-07.mp4",
  "/videos/glenn/glenn-08.mp4",
  "/videos/glenn/glenn-09.mp4",
  "/videos/glenn/glenn-10.mp4",
  "/videos/glenn/glenn-11.mp4",
  "/videos/glenn/glenn-12.mp4",
];

const images = [
  "/images/bg/bg-01.jpg",
  "/images/bg/bg-02.jpg",
  "/images/bg/bg-03.jpg",
  "/images/bg/bg-04.jpg",
  "/images/bg/bg-05.jpg",
];

const CYCLE_MS = 30_000;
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

  useEffect(() => { mutedRef.current  = muted;  }, [muted]);
  useEffect(() => { volumeRef.current = volume; }, [volume]);

  // Detect capabilities; kick off initial playback
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Deferred to the effect on purpose: matchMedia isn't available during SSR, and
    // setting this eagerly would make the client's first render disagree with the
    // server-rendered markup (hydration mismatch).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRM(mq.matches);
    const h = (e: MediaQueryListEvent) => setRM(e.matches);
    mq.addEventListener("change", h);

    const conn    = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const isMobile = window.innerWidth < 768;
    const isSlow   = conn?.saveData || ['slow-2g', '2g'].includes(conn?.effectiveType ?? '');

    if (!isMobile && !isSlow) {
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
    }

    return () => mq.removeEventListener("change", h);
  }, []);

  // Cycling — swaps video slots and advances image index every 30 s
  useEffect(() => {
    if (reducedMotion) return;

    const id = setInterval(() => {
      const nextIdx = idxRef.current + 1;
      idxRef.current = nextIdx;

      setFlip((f) => {
        if (videoEnabled.current) {
          const incoming = f ? slotA.current : slotB.current;
          const outgoing = f ? slotB.current : slotA.current;

          if (incoming) {
            incoming.muted       = mutedRef.current;
            incoming.volume      = volumeRef.current;
            incoming.currentTime = 0;
            incoming.play().catch(() => {});
          }
          if (outgoing) {
            outgoing.muted = true;
            outgoing.src   = videos[(nextIdx + 1) % videos.length];
            outgoing.load();
          }
        }
        return !f;
      });

      setImgIdx((i) => i + 1);
    }, CYCLE_MS);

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
      <div className="bg-slideshow">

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
            <video ref={slotA} muted loop playsInline aria-hidden="true" preload="auto" style={videoStyle} />
          </div>
          <div className={`bg-slide video-slide${flip ? " active" : ""}`}>
            <video ref={slotB} muted loop playsInline aria-hidden="true" preload="auto" style={videoStyle} />
          </div>
        </div>

      </div>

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
