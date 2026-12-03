"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    // Don't apply to users who prefer reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp:        0.08,   // lower = more glide (0.1 is default, 0.08 feels gentler)
      smoothWheel: true,
      syncTouch:   false,  // keep native momentum on touch/trackpad
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;   // lets components (cover wall) scroll through Lenis
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
