"use client";

import { useEffect, useRef } from "react";

/* Full-bleed ice-floe band between the concierge and the shows; the video is decorative, the heading over it is the shows question.
   The source is attached only when the band is near the viewport and plays only while visible; with reduced motion
   or data-saver it stays a still poster. The section carries the poster as a CSS background, so the water-reflection
   clone (which drops <video>) shows the still instead of a second player. */
// Switch the band footage here (one line). Ice: ["/videos/ice-section.mp4", "/videos/ice-section-poster.jpg"]
const [SRC, POSTER] = ["/videos/performance-loop.mp4", "/videos/performance-loop-poster.jpg"];

export default function IceVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || conn?.saveData) return;
    v.muted = true;
    let attached = false;
    let inView = false;
    const play = () => { if (inView) v.play().catch(() => {}); };
    v.addEventListener("canplay", play);
    const near = new IntersectionObserver((es) => {
      if (es[0].isIntersecting && !attached) { attached = true; v.src = SRC; v.load(); near.disconnect(); }
    }, { rootMargin: "800px 0px" });
    const vis = new IntersectionObserver((es) => {
      inView = es[0].isIntersecting;
      if (!attached) return;
      if (inView) play(); else v.pause();
    }, { threshold: 0.1 });
    near.observe(v);
    vis.observe(v);
    return () => { near.disconnect(); vis.disconnect(); v.removeEventListener("canplay", play); };
  }, []);

  return (
    <div className="ice-band" style={{ backgroundImage: `url(${POSTER})` }}>
      <video ref={ref} aria-hidden="true" muted loop playsInline preload="metadata" poster={POSTER} tabIndex={-1} disablePictureInPicture />
    </div>
  );
}
