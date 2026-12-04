"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * The paraglider hovers, centred above the mailing list (Erik, 2026-12-04): no travel, no wrap-around.
 * A very gentle, purely time-based bob and banking tilt (transform only), running only while the section is on or near the screen.
 * The outer wrapper (.gl-reveal) is faded in/out by ScrollReveal like the other sections; the inner one (.gl-fly) carries the hover motion.
 * Reduced motion: no movement, it just sits there.
 */
const BOB_PX = 7;           // vertical drift amplitude
const BOB_PERIOD_S = 8;     // seconds per bob cycle
const TILT_DEG = 1.2;       // banking tilt amplitude
const TILT_PERIOD_S = 11;   // seconds per tilt cycle (different from the bob so the motion never looks mechanical)
const NEAR_PX = 250;        // the section counts as on screen this far outside the viewport

export default function GliderReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const fly = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current, g = fly.current;
    if (!host || !g || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, near = false, t0 = 0;
    const frame = (now: number) => {
      raf = 0;
      if (!t0) t0 = now;
      const s = (now - t0) / 1000;
      g.style.transform = `translate3d(0, ${Math.sin(s / BOB_PERIOD_S * Math.PI * 2) * BOB_PX}px, 0) rotate(${Math.sin(s / TILT_PERIOD_S * Math.PI * 2) * TILT_DEG}deg)`;
      if (near && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (near && !document.hidden && !raf) raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; wake(); }, { rootMargin: `${NEAR_PX}px 0px` });
    io.observe(host);
    document.addEventListener("visibilitychange", wake);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", wake); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} className="gl-reveal">
      <div ref={fly} className="gl-fly">{children}</div>
    </div>
  );
}
