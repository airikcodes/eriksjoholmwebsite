"use client";

import { useEffect, useRef } from "react";

/* Looping video for a hero banner. Render it INSIDE the page's `.page-photo` div (inside `.page-photo-wrap`, app/globals.css),
   which already carries the still image as its CSS background (the fallback) and the bottom scrim (::after of the wrap).
   The video fills the band (object-fit cover, no layout shift), is decorative (aria-hidden), plays only while the band is on screen
   and the tab is visible, and stays a still poster with prefers-reduced-motion, data-saver, or when the band is a faint ghost (dark theme). */
export default function BannerVideo({ src, poster, position = "50% 40%" }: { src: string; poster: string; position?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    if (parseFloat(getComputedStyle(v.parentElement ?? v).opacity) < 0.5) return;   // ghost band: no point decoding video
    v.muted = true;
    let inView = true;
    const sync = () => { if (inView && !document.hidden) v.play().catch(() => {}); else v.pause(); };
    const io = new IntersectionObserver((es) => { inView = es[0].isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(v);
    document.addEventListener("visibilitychange", sync);
    v.addEventListener("canplay", sync);
    sync();
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", sync); v.removeEventListener("canplay", sync); };
  }, []);

  return (
    <video
      ref={ref} src={src} poster={poster} aria-hidden="true" muted loop playsInline preload="metadata" tabIndex={-1} disablePictureInPicture
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: position, display: "block" }}
    />
  );
}
