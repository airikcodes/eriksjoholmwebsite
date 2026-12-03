"use client";

import { useEffect, useRef } from "react";

/** One-line h2 that shrinks (px, via --fit-size) until it fits its container; re-fits once the handwriting font has loaded. */
export default function FitH2({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const h = ref.current;
    const box = h?.parentElement;
    if (!h || !box) return;
    const fit = () => {
      h.style.removeProperty("--fit-size");
      const cs = getComputedStyle(box);
      const avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const w = h.scrollWidth;
      if (w > avail && avail > 0) h.style.setProperty("--fit-size", Math.max(14, parseFloat(getComputedStyle(h).fontSize) * (avail / w) * 0.99) + "px");
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    document.fonts?.load('1em "Erik Hand"').then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [children]);
  return (
    <h2 ref={ref} id={id} className={className}>
      {children}
    </h2>
  );
}
