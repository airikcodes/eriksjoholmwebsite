"use client";

import { useEffect, useState } from "react";

// Spotify bar docked at the bottom of every page (Erik, 2026-12-09). A small music button, the last cell of the bar, opens it.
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

  // tablet/desktop: the music button is a transparent hit area over extra left padding of the centred bar (view bar or language box), so play + bar read as ONE box
  useEffect(() => {
    const root = document.documentElement;
    const clear = () => { ["--dock-left", "--dock-bottom", "--dock-h"].forEach((v) => root.style.removeProperty(v)); root.removeAttribute("data-dock"); };
    const place = () => {
            const cand = Array.from(document.querySelectorAll<HTMLElement>(".vw-pill[data-show='true'], .lang-box"));
      const el = cand.find((e) => { const cs = getComputedStyle(e); const b = e.getBoundingClientRect(); return cs.display !== "none" && b.width > 0 && parseFloat(cs.opacity) > 0.5; });
      if (!el) { clear(); return; }
      const b = el.getBoundingClientRect();
      root.style.setProperty("--dock-left", `${Math.round(b.right) - Math.round(b.height)}px`);
      root.style.setProperty("--dock-bottom", `${Math.round(window.innerHeight - b.bottom)}px`);
      root.style.setProperty("--dock-h", `${Math.round(b.height)}px`);
      root.setAttribute("data-dock", "1");
    };
    place();
    const id = window.setInterval(place, 250);
    window.addEventListener("resize", place);
    return () => { window.clearInterval(id); window.removeEventListener("resize", place); clear(); };
  }, []);

  return (
    <>
      <style>{`/* Hero sound button hidden for now (the video has no sound); the code stays in PersistentBackground.tsx for the later own player. Erik, 2026-12-09 */.bg-sound{display:none !important}/* cookie banner (Erik 2026-12-10): bottom-right, directly above the music button; steps up above the bar while the bar is open */.consent{left:auto !important;right:max(1.5rem, env(safe-area-inset-right, 0px)) !important;bottom:calc(max(1.5rem, env(safe-area-inset-bottom, 0px) + 0.75rem) + 3.5rem) !important;z-index:62 !important}html[data-music-open] .consent{bottom:calc(104px + 1rem + 3.5rem) !important}@media(max-width:600px){.consent{right:12px !important;left:12px !important;width:auto !important}}@media(min-width:641px){html[data-dock] .spotify-dock-toggle{left:var(--dock-left) !important;right:auto !important;bottom:var(--dock-bottom) !important;height:var(--dock-h) !important;width:var(--dock-h) !important;border-radius:0 !important;box-sizing:border-box;border:0 !important;background:transparent !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;box-shadow:none !important;transition:none !important}html[data-dock] .spotify-dock-toggle::after{content:"";position:absolute;left:0;top:15px;bottom:15px;width:1px;background:rgba(0,0,0,.15)}html[data-dock] .vw-pill,html[data-dock] .lang-box{padding-right:calc(20px + var(--dock-h)) !important}html[data-dock] .consent{bottom:max(1.5rem, env(safe-area-inset-bottom, 0px) + 0.75rem) !important}html[data-dock][data-music-open] .consent{bottom:calc(104px + 1rem) !important}@media(max-width:1040px){html[data-dock] .consent{bottom:calc(4.9rem + 42px + 12px) !important}html[data-dock][data-music-open] .consent{bottom:calc(104px + 1rem + 42px + 12px) !important}}html[data-music-open] .vw-pill,html[data-music-open] .lang-box{bottom:calc(104px + 1rem) !important}}/* phone: music button is a transparent hit area over the left padding of the bar (Erik 2026-12-11) */@media(max-width:700px){html[data-dock] .lang-box{padding-right:calc(16px + var(--dock-h)) !important}}@media(max-width:640px){html[data-dock] .spotify-dock-toggle{border-radius:0 !important;left:var(--dock-left) !important;right:auto !important;width:44px !important;height:44px !important;box-sizing:border-box;border:0 !important;background:transparent !important;box-shadow:none !important;backdrop-filter:none !important;-webkit-backdrop-filter:none !important;bottom:var(--dock-bottom) !important;transition:none !important}html[data-dock] .spotify-dock-toggle::after{content:"";position:absolute;left:0;top:10px;bottom:10px;width:1px;background:rgba(0,0,0,.15)}html[data-dock] .vw-pill,html[data-dock] .lang-box{padding-right:58px !important;left:1rem !important;right:auto !important;transform:none !important;max-width:calc(100vw - 2rem) !important;box-sizing:border-box}html[data-dock] .lang-box,html[data-home][data-dock] .lang-box{bottom:max(1rem,calc(env(safe-area-inset-bottom,0px) + .75rem)) !important}html[data-music-open][data-dock] .lang-box{bottom:calc(104px + 1rem) !important}html[data-dock][data-music-open] .consent{bottom:calc(104px + 1rem + 3.5rem) !important}}`}</style>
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: 2 }}><path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" /></svg>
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
