"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * One-time gentle arrival for the paragliders photo: fades in while drifting a short way up and to the right
 * (from slightly lower-left), once ~30% of it is on screen. The hidden state is only set by JS (class gl-armed),
 * so there is no flash and no hidden image if JS is missing. Reduced motion: shown at once, no motion.
 */
export default function GliderReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.7 && r.bottom > 0) return;   // already in view on load: leave it be
    el.classList.add("gl-armed");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("gl-in"); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="gl-reveal">{children}</div>;
}
