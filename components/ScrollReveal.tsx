"use client";

import { useEffect } from "react";
import { waterLinePx } from "@/lib/water-line";

/* Home page scroll reveals (Erik, 2026-12-04): content fades in (plus a few px of upward drift) once it is ABOVE the water reflection line,
   never while it is still inside the water band. One-time per element, mild stagger for elements that arrive together.
   Mount once; it finds its targets by selector, so no markup has to change. JS adds the hidden state (server HTML and no-JS stay visible);
   reduced motion does nothing at all. Anything already above the line on load, or scrolled past (deep link, reload mid-page, anchor jump), shows at once. */
export const REVEAL_MS = 1000;        // fade + rise duration
export const REVEAL_RISE_PX = 14;     // upward drift
export const STAGGER_MS = 70;         // step between elements arriving together
export const STAGGER_CAP = 5;         // at most this many steps (so the last one waits STAGGER_MS * STAGGER_CAP)
export const REVEAL_EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";   // same graceful ease as the carousel

/* Not here on purpose: hero, the story carousel (its own transitions), the water mirror, the paragliders (GliderReveal), nav, sound button,
   the ridge, the request section (BookingConversation has its own staggered reveal) and the mailing list (RevealSection; both now also wait for the water line). */
const TARGETS = [
  "#listen .concierge-heading", "#listen .concierge-sub", "#listen .ss-tabs", "#listen .concierge-form", "#listen .conc-quick",
  "#listen .acc-grid > *", "#listen .acc-open-row",
  "#listen .bk-shows > *", "#listen .conc-window",
].join(",");

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.style.setProperty("--rv-ms", `${REVEAL_MS}ms`);
    root.style.setProperty("--rv-y", `${REVEAL_RISE_PX}px`);
    root.style.setProperty("--rv-ease", REVEAL_EASE);

    const pending = new Set<HTMLElement>();
    let raf = 0;
    const done = (el: HTMLElement, delay: number) => window.setTimeout(() => { el.classList.remove("scr", "scr-in", "scr-now"); el.style.removeProperty("--rv-d"); }, REVEAL_MS + delay + 150);

    const check = () => {
      raf = 0;
      if (!pending.size) return;
      const line = window.innerHeight - waterLinePx();
      const batch: { el: HTMLElement; past: boolean }[] = [];
      pending.forEach((el) => {
        if (!el.isConnected) { pending.delete(el); return; }
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;           // inside a hidden tab panel: wait until it is shown
        if (r.top < line) batch.push({ el, past: r.bottom < 0 });   // above the water line (or already scrolled past)
      });
      batch.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      batch.forEach(({ el, past }, i) => {
        pending.delete(el);
        if (past) { el.classList.remove("scr"); return; }   // scrolled past before it was ever seen: no animation
        const delay = Math.min(i, STAGGER_CAP) * STAGGER_MS;
        el.style.setProperty("--rv-d", `${delay}ms`);
        el.classList.add("scr-in");
        done(el, delay);
      });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(check); };
    const later = () => { schedule(); window.setTimeout(schedule, 120); window.setTimeout(schedule, 450); };

    const hashTarget = () => {   // anchor jump: reveal the target and everything inside it at once
      const id = decodeURIComponent(window.location.hash.slice(1));
      const t = id ? document.getElementById(id) : null;
      if (!t) return;
      pending.forEach((el) => { if (t === el || t.contains(el) || el.contains(t)) { pending.delete(el); el.classList.remove("scr", "scr-in"); } });
    };

    const init = () => {
      const line = window.innerHeight - waterLinePx();
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el.closest(".water, .live-carousel, .hero-section, [data-no-reveal]")) return;
        const cs = getComputedStyle(el);
        if (cs.transform !== "none" || cs.animationName !== "none" || +cs.opacity !== 1) return;   // already animated by its own code: leave it alone
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.top < line) return;               // already above the line on load: visible at once
        el.classList.add("scr");
        pending.add(el);
      });
      hashTarget();
      later();
    };
    const t0 = window.setTimeout(init, 60);   // after hydration and the first layout

    const onHash = () => { hashTarget(); later(); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", later, true);   // a tab switch or an accordion opening can bring hidden items into view without a scroll
    return () => {
      window.clearTimeout(t0); cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", onHash); document.removeEventListener("click", later, true);
      pending.forEach((el) => el.classList.remove("scr", "scr-in", "scr-now"));
    };
  }, []);
  return null;
}
