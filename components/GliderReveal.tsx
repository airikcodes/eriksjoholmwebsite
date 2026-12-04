"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Paragliders photo (both gliders in ONE cut-out, moved as a single unit so no wing can ever be clipped).
 * Purely time-based (Erik, 2026-12-04): they fly at their own pace and ignore scrolling completely.
 *  - slow, steady glide right to left, never backwards: in from the right edge, out on the left, then wrap round (faded across the edges);
 *  - one rAF loop, time-based (dt), only while the section is on or near the screen; a hidden tab pauses it (rAF stops, dt is clamped on return);
 *  - slight bob and banking tilt follow the flown distance. transform + opacity only.
 * Reduced motion: no movement, the picture just sits centred.
 */
const SPEED_PX_S = 24;      // flying speed, px per second (~65 s to cross a 1280px screen); tune here
const BOB_PX = 6;           // vertical bob amplitude
const BOB_PERIOD = 600;     // flight px per bob cycle
const TILT_DEG = 1.1;       // banking tilt amplitude
const FADE_PX = 200;        // fade distance at both wrap edges
const NEAR_PX = 250;        // the section counts as on screen this far outside the viewport

export default function GliderReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const fly = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current, g = fly.current;
    if (!host || !g || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pos = 0, raf = 0, last = 0, near = false;
    const half = () => host.clientWidth / 2 + ((g.querySelector("img, video")?.clientWidth) ?? 300) / 2;       // centre to just outside the section edge
    const draw = () => {
      const h = half(), span = h * 2;
      const x = h - (((pos % span) + span) % span);                     // pos = 0 -> fully off the right; decreasing; wraps -h -> +h
      const k = Math.max(0, Math.min(1, (h - Math.abs(x)) / FADE_PX));  // 0 at the wrap points / off-screen
      const ph = pos / BOB_PERIOD * Math.PI * 2;
      g.style.transform = `translate3d(${x}px, ${Math.sin(ph) * BOB_PX}px, 0) rotate(${Math.cos(ph) * TILT_DEG}deg)`;
      g.style.opacity = String(k * k * (3 - 2 * k));
    };
    draw();   // starts off the right edge, invisible
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      pos += SPEED_PX_S * dt;
      draw();
      if (near && !document.hidden) raf = requestAnimationFrame(frame); else last = 0;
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
