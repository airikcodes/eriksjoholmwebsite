"use client";

import { useEffect } from "react";

/* Home page scroll reveals (Erik, 2026-12-04): content materialises out of the cream page colour as it travels up through a soft zone along the bottom of the viewport.
   Scroll-linked: an element is invisible while its top edge is below ZONE_START and fully there at ZONE_END (fractions of the viewport height, from the top),
   with a subtle rise and blur-to-sharp tied to the same progress. The shown value follows the scroll position through short time-based damping (TAU_S), so a
   trackpad burst never looks jittery. Once revealed an element stays revealed (scrolling back up never hides it again).
   Mount once; targets are found by selector. JS adds the hidden state (server HTML / no-JS stay visible); reduced motion does nothing.
   Items already above the zone on load, scrolled past, inside an anchor target (deep link, hash jump) or shown by a tab switch appear at once or ease in from where they are. */
export const ZONE_START = 0.98;       // element top at this fraction of the viewport height (from the top): still invisible
export const ZONE_END = 0.74;         // element top at this fraction: fully opaque (a zone of about the bottom 24% of the screen)
export const RISE_PX = 12;            // upward drift while it appears
export const BLUR_PX = 4;             // blur-to-sharp while it appears
export const TAU_S = 0.28;            // damping time constant of the shown value (bigger = more inertia)
export const STAGGER = 0.03;          // progress lag per sibling in the same row (about 7 px of scroll each)
export const STAGGER_CAP = 5;         // at most this many steps

/* Not here on purpose: hero (own intro), the story carousel, the water band under it, the paragliders (GliderReveal), nav, sound button, the ridge,
   the request section (BookingConversation reveals itself) and the mailing list (RevealSection). */
const TARGETS = [
  "#listen .concierge-heading", "#listen .concierge-sub", "#listen .ss-tabs", "#listen .concierge-form", "#listen .conc-quick",
  "#listen .acc-grid > *", "#listen .acc-open-row",
  "#listen .bk-shows > *", "#listen .conc-window",
].join(",");

type Item = { el: HTMLElement; target: number; cur: number; bias: number };

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items: Item[] = [];
    let raf = 0, last = 0, idleUntil = 0;
    const clear = (el: HTMLElement) => { el.classList.remove("scr"); el.style.removeProperty("opacity"); el.style.removeProperty("transform"); el.style.removeProperty("filter"); };
    const paint = (it: Item) => {
      const e = 1 - Math.pow(1 - it.cur, 3);                 // ease-out of the shown value: soft arrival
      it.el.style.opacity = String(e);
      it.el.style.transform = `translate3d(0, ${((1 - e) * RISE_PX).toFixed(2)}px, 0)`;
      it.el.style.filter = e < 0.995 ? `blur(${((1 - e) * BLUR_PX).toFixed(2)}px)` : "";
    };
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const vh = window.innerHeight, a = 1 - Math.exp(-dt / TAU_S);
      let busy = false;
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i], el = it.el;
        if (!el.isConnected) { items.splice(i, 1); continue; }
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;                          // hidden tab panel: wait
        const raw = (ZONE_START * vh - r.top) / ((ZONE_START - ZONE_END) * vh) - it.bias;
        const p = r.bottom < 0 ? 1 : Math.max(0, Math.min(1, raw));            // scrolled past: fully there
        if (p > it.target) it.target = p;                                       // never goes back
        if (it.cur < it.target) { it.cur += (it.target - it.cur) * a; if (it.target - it.cur < 0.002) it.cur = it.target; paint(it); busy = true; }
        if (it.cur >= 0.999 && it.target >= 1) { clear(el); items.splice(i, 1); }
      }
      if (busy || now < idleUntil) raf = requestAnimationFrame(frame); else last = 0;
    };
    const wake = () => { idleUntil = performance.now() + 400; if (!raf) raf = requestAnimationFrame(frame); };

    const reveal = (match: (el: HTMLElement) => boolean) => {    // anchor jump: show at once
      for (let i = items.length - 1; i >= 0; i--) if (match(items[i].el)) { clear(items[i].el); items.splice(i, 1); }
    };
    const hashTarget = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const t = id ? document.getElementById(id) : null;
      if (t) reveal((el) => t === el || t.contains(el) || el.contains(t));
    };

    const init = () => {
      const vh = window.innerHeight;
      const rows = new Map<number, number>();                                  // top (rounded) -> siblings counted so far
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el.closest(".water, .live-carousel, .hero-section, [data-no-reveal]")) return;
        const cs = getComputedStyle(el);
        if (cs.transform !== "none" || cs.animationName !== "none" || +cs.opacity !== 1) return;   // has its own motion: leave it alone
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.top < ZONE_END * vh) return;                      // already above the zone on load: visible at once
        const key = Math.round(r.top / 10);
        const n = rows.get(key) ?? 0; rows.set(key, n + 1);
        const it: Item = { el, target: 0, cur: 0, bias: Math.min(n, STAGGER_CAP) * STAGGER };
        el.classList.add("scr");
        el.style.opacity = "0"; el.style.transform = `translate3d(0, ${RISE_PX}px, 0)`; el.style.filter = `blur(${BLUR_PX}px)`;
        items.push(it);
      });
      hashTarget();
      wake();
    };
    const t0 = window.setTimeout(init, 60);   // after hydration and the first layout

    const onHash = () => { hashTarget(); wake(); };
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", wake, true);   // tab switch / accordion open can bring hidden items into view without a scroll
    return () => {
      window.clearTimeout(t0); cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake); window.removeEventListener("resize", wake);
      window.removeEventListener("hashchange", onHash); document.removeEventListener("click", wake, true);
      items.forEach((it) => clear(it.el));
    };
  }, []);
  return null;
}
