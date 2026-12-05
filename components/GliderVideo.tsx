"use client";
import { useEffect, useRef, useState } from "react";

/* Erik paragliding, seen as if through binoculars: the original footage in full colour, 640x640, VP9 WebM with alpha.
   The alpha is a soft round viewport with a feathered edge, so the picture dissolves into the paper like a soft ball (no hard circle).
   Safari (no VP9 alpha), browsers without VP9 and reduced motion get the matching poster PNG instead. Plays only while near the viewport. */
const SRC = "/videos/paraglider-binoculars.webm?v=5";
const POSTER = "/images/paraglider-binoculars-poster.png?v=5";
const SIZE = "min(78vw, 360px)";   // square frame; the soft ball fills it (visible disc ~ 96%)
const NEAR_PX = 250;

export default function GliderVideo() {
  const [ratio, setRatio] = useState("1 / 1");   // the file's natural aspect (read once loaded), so a different loop can be dropped in without code changes
  const [still, setStill] = useState(true);   // static poster until we know the video is safe (no flash of a black/opaque frame)
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const ua = navigator.userAgent;
    const safari = /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(ua) || /iP(hone|ad|od)/.test(ua);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ok = !safari && !reduced && !!document.createElement("video").canPlayType('video/webm; codecs="vp9"');
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount/prop-sync state set; moving it would change timing or cause a hydration flash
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
  const style = { width: SIZE, height: "auto", aspectRatio: ratio, display: "block", margin: "0 auto", background: "transparent" } as const;
  return still
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={POSTER} alt="Erik paragliding" width={640} height={640} style={style} loading="lazy" decoding="async" onLoad={(e) => { const i = e.currentTarget; if (i.naturalWidth) setRatio(`${i.naturalWidth} / ${i.naturalHeight}`); }} />
    : <video ref={ref} src={SRC} poster={POSTER} muted loop playsInline preload="metadata" onLoadedMetadata={(e) => { const v = e.currentTarget; if (v.videoWidth) setRatio(`${v.videoWidth} / ${v.videoHeight}`); }} aria-label="Erik paragliding" style={style} />;
}
