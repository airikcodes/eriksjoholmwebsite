"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

/* Photo carousel of live shows; replaces the performance-loop video band (components/IceVideo.tsx is kept, see ToldAndSung.tsx for the one-line switch back).
   Native scroll-snap track: swipe and trackpad work for free, the arrows and dots just scroll it. No autoplay.
   Photos are 1600x1200 (4:3); the slide is taller than the old video band so faces and guitars are cropped as little as possible. */

export type LiveCarouselCopy = { label: string; prev: string; next: string; dot: string };

const PHOTOS = [
  { src: "/images/live/01-amsterdam-storytelling.jpg", alt: "Erik performing at the Amsterdam Storytelling Festival" },
  { src: "/images/live/02-amsterdam-spotlight.jpg", alt: "Erik performing in a spotlight in Amsterdam" },
  { src: "/images/live/03-arbogast-festival.jpg", alt: "Erik playing guitar at the Arbogast Festival" },
  { src: "/images/live/04-mezrab-band.jpg", alt: "Erik with the band at Mezrab" },
  { src: "/images/live/05-mezrab-stage.jpg", alt: "Erik on stage at Mezrab" },
  { src: "/images/live/06-oerol.jpg", alt: "Erik playing at Oerol" },
  { src: "/images/live/07-tackork-lakeside.jpg", alt: "Erik playing beside a lake at Tackork" },
  { src: "/images/live/08-wasa-teater-band.jpg", alt: "Erik with the band at Wasa Teater" },
];

export default function LiveCarousel({ c }: { c: LiveCarouselCopy }) {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const n = PHOTOS.length;

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const j = (i + n) % n;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: j * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, [n]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const w = el.clientWidth || 1;
        setCur(Math.max(0, Math.min(n - 1, Math.round(el.scrollLeft / w))));
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [n]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(cur - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); goTo(cur + 1); }
  };

  return (
    <div className="live-carousel" role="region" aria-roledescription="carousel" aria-label={c.label} onKeyDown={onKey}>
      <div className="live-track" ref={track}>
        {PHOTOS.map((p, i) => (
          <div className="live-slide" key={p.src} role="group" aria-roledescription="slide" aria-label={c.dot.replace("{n}", String(i + 1)).replace("{total}", String(n))}>
            <Image src={p.src} alt={p.alt} fill sizes="100vw" priority={i === 0} loading={i === 0 ? undefined : "lazy"} />
          </div>
        ))}
      </div>
      <button type="button" className="live-btn live-btn--prev" aria-label={c.prev} onClick={() => goTo(cur - 1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" className="live-btn live-btn--next" aria-label={c.next} onClick={() => goTo(cur + 1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <div className="live-dots">
        {PHOTOS.map((p, i) => (
          <button type="button" key={p.src} className="live-dot" aria-label={c.dot.replace("{n}", String(i + 1)).replace("{total}", String(n))} aria-current={i === cur ? "true" : undefined} onClick={() => goTo(i)} />
        ))}
      </div>
    </div>
  );
}
