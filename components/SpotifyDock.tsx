"use client";

import { useEffect, useState } from "react";

// Spotify bar docked at the bottom of every page (Erik, 2026-12-09). A small music button bottom-left opens it.
// The embed keeps playing while visitors move between pages (it lives in the locale layout and stays mounted once opened;
// closing only hides it). Staging only until Erik says "go".
const ARTIST_ID = "1UpcgaCHBwic2IqUQ3hHdp";
const EMBED = `https://open.spotify.com/embed/artist/${ARTIST_ID}?utm_source=generator&theme=1`;

const btn: React.CSSProperties = {
  width: "2.75rem", height: "2.75rem", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
  background: "rgba(255,255,255,0.9)", color: "#111", border: "1px solid rgba(0,0,0,0.18)",
  backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)", cursor: "pointer", padding: 0,
};

export default function SpotifyDock() {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);

  useEffect(() => {
    if (open) setEverOpened(true);
    // lets other fixed controls (the hero sound button) step up above the bar while it is open
    if (open) document.documentElement.setAttribute("data-music-open", "1"); else document.documentElement.removeAttribute("data-music-open");
    return () => document.documentElement.removeAttribute("data-music-open");
  }, [open]);

  return (
    <>
      <style>{`/* Hero sound button hidden for now (the video has no sound); the code stays in PersistentBackground.tsx for the later own player. Erik, 2026-12-09 */.bg-sound{display:none !important}/* cookie banner: moves to the bottom-left so it never covers the music button; steps up above the bar while the bar is open; on phones it sits above the button */.consent{right:auto !important;left:16px !important;z-index:62 !important}html[data-music-open] .consent{bottom:calc(104px + 16px) !important}@media(max-width:600px){.consent{left:12px !important;bottom:calc(max(1.5rem, env(safe-area-inset-bottom, 0px) + 0.75rem) + 3.5rem) !important}html[data-music-open] .consent{bottom:calc(104px + 1rem + 3.5rem) !important}}`}</style>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Hide music player" : "Show music player"}
        aria-expanded={open}
        className="spotify-dock-toggle"
        style={{
          ...btn, position: "fixed", zIndex: 61,
          right: "max(1.5rem, env(safe-area-inset-right, 0px))",
          bottom: open ? "calc(104px + 1rem)" : "max(1.5rem, calc(env(safe-area-inset-bottom, 0px) + 0.75rem))",
          transition: "bottom .25s ease",
        }}
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 18V6l11-2v12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><circle cx="6.5" cy="18" r="2.8" /><circle cx="17.5" cy="16" r="2.8" /></svg>
        )}
      </button>

      <div
        aria-hidden={!open}
        style={{
          position: "fixed", zIndex: 60, left: 0, right: 0, bottom: 0,
          width: "100%", height: 104, overflow: "hidden", background: "#545454",   /* same grey as the embed, so its own rounded corners disappear */
          padding: "12px max(1.5rem, env(safe-area-inset-right, 0px)) 12px max(1.5rem, env(safe-area-inset-left, 0px))",
          boxSizing: "border-box",
          transform: open ? "translateY(0)" : "translateY(calc(100% + 1rem))",
          opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none",
          transition: "transform .25s ease, opacity .2s ease",
        }}
      >
        {everOpened && (
          <iframe
            title="Erik Sjøholm on Spotify"
            src={EMBED}
            width="100%" height="80" frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ borderRadius: 0, border: 0, display: "block" }}
          />
        )}
      </div>
    </>
  );
}
