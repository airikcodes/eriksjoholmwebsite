"use client";
import { useEffect, useRef, useState } from "react";

/* The paraglider (Erik himself) as a looping cut-out video: VP9 WebM with alpha, 480x480, canopy across the top ~90% of the frame.
   Safari (no VP9 alpha), browsers without VP9 and reduced motion get the transparent poster PNG instead. Plays only while near the viewport. */
const SRC = "/videos/paraglider-loop.webm";
const POSTER = "/images/paraglider-loop-poster.png";
const SIZE = "min(70vw, 290px)";   // square frame; the canopy fills ~90% of it, so ~260 px on desktop
const NEAR_PX = 250;

export default function GliderVideo() {
  const [still, setStill] = useState(true);   // static poster until we know the video is safe (no flash of a black/opaque frame)
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const ua = navigator.userAgent;
    const safari = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(ua) || /iP(hone|ad|od)/.test(ua);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ok = !safari && !reduced && !!document.createElement("video").canPlayType('video/webm; codecs="vp9"');
    setStill(!ok);
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (still || !v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !document.hidden) v.play().catch(() => {}); else v.pause(); }, { rootMargin: `${NEAR_PX}px 0px` });
    io.observe(v);
    const vis = () => { if (document.hidden) v.pause(); };
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, [still]);
  const style = { width: SIZE, height: "auto", aspectRatio: "1 / 1", display: "block", background: "transparent" } as const;
  return still
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={POSTER} alt="Erik paragliding" width={480} height={480} style={style} loading="lazy" decoding="async" />
    : <video ref={ref} src={SRC} poster={POSTER} muted loop playsInline preload="auto" aria-label="Erik paragliding" style={style} />;
}
