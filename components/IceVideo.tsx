"use client";

import { useEffect, useRef } from "react";
import FitH2 from "./FitH2";

/* Full-bleed ice-floe band between the concierge and the shows; the video is decorative, the heading over it is the shows question.
   The source is attached only when the band is near the viewport and plays only while visible; with reduced motion
   or data-saver it stays a still poster. The section carries the poster as a CSS background, so the water-reflection
   clone (which drops <video>) shows the still instead of a second player. */
export default function IceVideo({ heading, subtitle }: { heading: string; subtitle?: string }) {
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
      if (es[0].isIntersecting && !attached) { attached = true; v.src = "/videos/ice-section.mp4"; v.load(); near.disconnect(); }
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
    <div className="ice-band">
      <video ref={ref} aria-hidden="true" muted loop playsInline preload="metadata" poster="/videos/ice-section-poster.jpg" tabIndex={-1} disablePictureInPicture />
      <div className="ice-scrim" aria-hidden="true" />
      <div className="ice-title">
        <div className="ice-titlebox">
          <FitH2 id="shows-heading" className="ice-h2 home-title font-[family-name:var(--font-cormorant)] font-light">{heading}</FitH2>
          {subtitle && <p className="ice-sub">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
