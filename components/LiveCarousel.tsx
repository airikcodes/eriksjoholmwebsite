"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* Photo carousel of live shows; replaces the performance-loop video band (components/IceVideo.tsx is kept, see ToldAndSung.tsx for the one-line switch back).
   Native scroll-snap track: swipe and trackpad work for free, the arrows and dots just scroll it. No autoplay.
   Photos are 1600x1200 (4:3); the slide is taller than the old video band so faces and guitars are cropped as little as possible. */

export type LiveCarouselCopy = { label: string; prev: string; next: string; dot: string };
/* Optional story mode (home "in-carousel" placement): the About sentences ride on the photos, like one Instagram post.
   lines = one sentence per slide (homeIntro.story, 8 lines). */
export type LiveCarouselIntro = { lines: string[]; readMore: string; href: string; slide: string };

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

/* STORY: order of the slides in story mode; slide i shows intro.lines[i] (dictionary homeIntro.story, 8 lines). Reorder freely:
   move an entry and its line together (the lines are in the dictionaries, in this order).
   place = small proper-noun caption taken from the alt texts / About copy (not translated).  more = the "Read more" link. */
type Slide = { src: string; alt: string; place?: string; more?: boolean };
const byFile = (f: string) => PHOTOS.find((p) => p.src.includes(f))!;
const STORY: Slide[] = [
  { ...byFile("02-amsterdam-spotlight") },                                   // who I am
  { ...byFile("06-oerol"), place: "Oerol" },                                  // songs that don't rush
  { ...byFile("05-mezrab-stage"), place: "Mezrab" },                          // love, loss, distance, homecoming
  { ...byFile("03-arbogast-festival"), place: "Arbogast Festival" },          // English and Swedish
  { ...byFile("01-amsterdam-storytelling"), place: "Amsterdam Storytelling Festival" }, // songs and spoken narrative
  { ...byFile("04-mezrab-band"), place: "Mezrab" },                           // performed across Europe
  { ...byFile("07-tackork-lakeside"), place: "Tackork" },                     // every song earns its place
  { ...byFile("08-wasa-teater-band"), place: "Wasa Teater", more: true },     // GLENN + Read more
];

export default function LiveCarousel({ c, intro }: { c: LiveCarouselCopy; intro?: LiveCarouselIntro }) {
  const slides: Slide[] = intro ? STORY : PHOTOS;
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const n = slides.length;
  const label = (i: number) => (intro?.slide ?? c.dot).replace("{n}", String(i + 1)).replace("{total}", String(n));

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
    <div className={`live-carousel${intro ? " live-carousel--story" : ""}`} role="region" aria-roledescription="carousel" aria-label={c.label} onKeyDown={onKey}>
      <div className="live-track" ref={track}>
        {slides.map((p, i) => {
          const text = intro ? intro.lines[i] : undefined;
          const cap = !!(intro && (text || p.place || p.more));
          return (
            <div className={`live-slide${cap ? " live-slide--cap" : ""}`} key={p.src} role="group" aria-roledescription="slide" aria-label={label(i)}>
              <Image src={p.src} alt={p.alt} fill sizes="100vw" priority={i === 0} loading={i === 0 ? undefined : "lazy"} />
              {cap && intro && (
                <div className="live-cap">
                  {text && <p className="live-cap-text">{text}</p>}
                  {p.place && <p className="live-cap-place">{p.place}</p>}
                  {p.more && <Link href={intro.href} className="live-more">{intro.readMore}</Link>}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <button type="button" className="live-btn live-btn--prev" aria-label={c.prev} onClick={() => goTo(cur - 1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" className="live-btn live-btn--next" aria-label={c.next} onClick={() => goTo(cur + 1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <div className="live-dots">
        {slides.map((p, i) => (
          <button type="button" key={p.src} className="live-dot" aria-label={label(i)} aria-current={i === cur ? "true" : undefined} onClick={() => goTo(i)} />
        ))}
      </div>
    </div>
  );
}
