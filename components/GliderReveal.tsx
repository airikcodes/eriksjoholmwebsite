"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Paragliders photo (both gliders in ONE cut-out, moved as a single unit so no wing can ever be clipped).
 * They only ever fly FORWARD, right to left, whichever way you scroll:
 *  - travel D starts at 0 = fully off the right edge when the section first approaches the viewport, then grows with the
 *    absolute scroll movement, so on a normal scroll to the section they have flown in and sit near the centre-right;
 *    keep scrolling and they cross to the left, leave, and re-enter from the right (seamless wrap, faded across the edges);
 *  - one rAF loop owns the position: a target accumulates |scroll delta|, the shown position eases toward it with
 *    time-based damping (1 - exp(-dt/tau)) and a speed cap, so wheel notches / trackpad bursts become one continuous glide
 *    that drifts on after you stop and settles softly. A very slow idle drift keeps them alive while the section is in view;
 *  - slight bob and banking tilt follow the eased position. transform + opacity only.
 * Only runs while the photo is near the viewport. Reduced motion: no movement, the picture just sits centred.
 */
const IDLE_PX_S = 8;        // idle drift to the left while the section is in view (px per second)
const TAU_S = 0.45;         // damping time constant in seconds (bigger = floatier, longer glide-out)
const MAX_SPEED = 420;      // px/s cap on the shown speed: a fast scroll can never make it jump
const MAX_STEP = 400;       // px of scroll counted per event (ignores jumps like anchor links)
const REST_X = 0.25;        // where a normal scroll leaves them: this fraction of the half-width right of centre
const BOB_PX = 6;           // vertical bob amplitude
const BOB_PERIOD = 600;     // flight px per bob cycle
const TILT_DEG = 1.1;       // banking tilt amplitude
const FADE_PX = 200;        // fade distance at both wrap edges
const NEAR_PX = 250;        // the section counts as approaching this far below the viewport

export default function GliderReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const fly = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current, g = fly.current;
    if (!host || !g || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let target = 0, pos = 0, lastY = window.scrollY, raf = 0, last = 0, near = false, init = false, speed = 0.45;
    const dbg = window as unknown as { __glLog?: number[][] };
    const half = () => host.clientWidth / 2 + ((g.querySelector("img")?.clientWidth) ?? 300) / 2;       // centre to just outside the section edge
    const draw = () => {
      const h = half(), span = h * 2;
      const x = h - (((pos % span) + span) % span);                     // D = 0 -> fully off the right; decreasing; wraps -h -> +h
      const k = Math.max(0, Math.min(1, (h - Math.abs(x)) / FADE_PX));  // 0 at the wrap points / off-screen
      const ph = pos / BOB_PERIOD * Math.PI * 2;
      g.style.transform = `translate3d(${x}px, ${Math.sin(ph) * BOB_PX}px, 0) rotate(${Math.cos(ph) * TILT_DEG}deg)`;
      g.style.opacity = String(k * k * (3 - 2 * k));
      if (dbg.__glLog) dbg.__glLog.push([performance.now(), x, pos]);
    };
    draw();   // armed: off the right edge, invisible (the section is still far below, so there is no visible flash)
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      let step = (target - pos) * (1 - Math.exp(-dt / TAU_S));
      step = Math.max(0, Math.min(step, MAX_SPEED * dt));
      pos += step + IDLE_PX_S * dt;                                      // idle drift is added on top, not eased
      if (target < pos) target = pos;                                    // idle flight counts as flown
      draw();
      if (near) raf = requestAnimationFrame(frame); else last = 0;
    };
    const wake = () => { if (near && !raf) raf = requestAnimationFrame(frame); };
    const onScroll = () => {
      const y = window.scrollY;
      if (near && init) target += Math.min(Math.abs(y - lastY), MAX_STEP) * speed;   // direction does not matter
      lastY = y;
      wake();
    };
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      if (near && !init) {
        init = true;
        // map: from "section approaching" to "section centred" the pair flies from the right edge to REST_X
        const vh = window.innerHeight, b = host.getBoundingClientRect();
        const run = vh / 2 + b.height / 2 + NEAR_PX;                     // scroll distance from approach to centred
        speed = Math.max(0.2, (half() * (1 - REST_X)) / run);
        const done = Math.max(0, vh + NEAR_PX - b.top);                  // already scrolled into the approach (e.g. after a reload)
        target = pos = Math.min(done, run * 1.6) * speed;
        lastY = window.scrollY;
      }
      wake();
    }, { rootMargin: `${NEAR_PX}px 0px` });
    io.observe(host);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={ref} className="gl-reveal">
      <div ref={fly} className="gl-fly">{children}</div>
    </div>
  );
}
