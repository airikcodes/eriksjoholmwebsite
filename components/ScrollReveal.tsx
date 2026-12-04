"use client";

import { useEffect } from "react";
import { waterLinePx } from "@/lib/water-line";

/* Home page scroll reveals (Erik, 2026-12-04): content materialises out of the cream page colour as it travels up through a soft zone along the bottom of the viewport,
   and dissolves back into it when it leaves through the same zone again. Fully scroll-linked, both directions: an element is invisible while its top edge is below
   the zone start and fully there at the zone end, with a subtle rise and blur-to-sharp tied to the same progress. The shown value follows the scroll position through
   short time-based damping (TAU_S), so a trackpad burst never looks jittery and the reverse is the same curve. Elements in the middle of the screen are untouched.
   The bottom edge of the zone is the water line (the top of the fixed water band, plus a little air) where the band exists, else the bottom of the viewport.
   Mount once; targets are found by selector. JS adds the hidden state (server HTML / no-JS stay visible); reduced motion does nothing.
   Safeguards: every frame recomputes the target from the element's real position and keeps running until the shown value has arrived, so a jump (reload mid-page, anchor,
   keyboard Home/End, scrollbar drag, layout shift, tab switch) always settles to the correct state; nothing can stay hidden. */
export const ZONE_START = 0.98;       // element top at this fraction of the viewport height (from the top): still invisible (used when there is no water band)
export const ZONE_END = 0.74;         // element top at this fraction: fully opaque. The zone is (ZONE_START - ZONE_END) of the viewport tall; with a water band it is moved up to sit on the water line
export const RISE_PX = 12;            // upward drift while it appears
export const BLUR_PX = 4;             // blur-to-sharp while it appears
export const TAU_S = 0.28;            // damping time constant of the shown value (bigger = more inertia)
export const STAGGER = 0.03;          // progress lag per sibling in the same row (about 7 px of scroll each), the same in both directions
export const STAGGER_CAP = 5;         // at most this many steps

/* Not here on purpose: hero (own intro), the story carousel, the water band under it, nav, sound button, the ridge, the footer. */
const TARGETS = [
  "#listen .concierge-heading", "#listen .concierge-sub", "#listen .ss-tabs", "#listen .concierge-form", "#listen .conc-quick", "#listen .bkc-big",
  "#listen .acc-grid > *", "#listen .acc-open-row",
  "#listen .bk-shows > *", "#listen .conc-window",
  ".contact-photo--duo .gl-reveal",   // the hovering paraglider above the mailing list
  ".mail-inner > div > *",
].join(",");

type Item = { el: HTMLElement; target: number; cur: number; bias: number; shown: boolean };

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items: Item[] = [];
    let raf = 0, last = 0, idleUntil = 0;

    const paint = (it: Item) => {
      const e = 1 - Math.pow(1 - it.cur, 3);                 // ease-out of the shown value: soft arrival (and the same curve in reverse)
      if (e >= 0.999) {                                       // fully there: no inline state at all (no stray filter or layer)
        it.el.style.removeProperty("opacity"); it.el.style.removeProperty("transform"); it.el.style.removeProperty("filter");
        return;
      }
      it.el.style.opacity = String(e);
      it.el.style.transform = `translate3d(0, ${((1 - e) * RISE_PX).toFixed(2)}px, 0)`;
      it.el.style.filter = `blur(${((1 - e) * BLUR_PX).toFixed(2)}px)`;
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const vh = window.innerHeight, a = 1 - Math.exp(-dt / TAU_S);
      const zStart = Math.min(ZONE_START * vh, vh - waterLinePx());   // the water line is the bottom edge of the zone
      const zLen = (ZONE_START - ZONE_END) * vh;
      let busy = false;
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i], el = it.el;
        if (!el.isConnected) { items.splice(i, 1); continue; }
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;                          // hidden tab panel: wait
        const raw = (zStart - r.top) / zLen - it.bias;
        it.target = r.bottom < 0 ? 1 : Math.max(0, Math.min(1, raw));           // scrolled past the top: fully there (never stuck hidden)
        if (it.cur !== it.target || !it.shown) {
          it.cur += (it.target - it.cur) * a;
          if (Math.abs(it.target - it.cur) < 0.002) it.cur = it.target; else busy = true;
          it.shown = true; paint(it);
        }
      }
      if (busy || now < idleUntil) raf = requestAnimationFrame(frame); else last = 0;
    };
    const wake = () => { idleUntil = performance.now() + 500; if (!raf) raf = requestAnimationFrame(frame); };

    const hashTarget = () => {                 // anchor jump: the target and what is inside it appear at once
      const id = decodeURIComponent(window.location.hash.slice(1));
      const t = id ? document.getElementById(id) : null;
      if (!t) return;
      items.forEach((it) => { if (t === it.el || t.contains(it.el) || it.el.contains(t)) { it.cur = 1; paint(it); } });
    };

    const init = () => {
      const vh = window.innerHeight;
      const zStart = Math.min(ZONE_START * vh, vh - waterLinePx()), zLen = (ZONE_START - ZONE_END) * vh;
      const rows = new Map<number, number>();                                  // top (rounded) -> siblings counted so far
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (el.closest(".water, .live-carousel, .hero-section, [data-no-reveal]")) return;
        const cs = getComputedStyle(el);
        if (cs.transform !== "none" || cs.animationName !== "none" || +cs.opacity !== 1) return;   // has its own motion: leave it alone
        const r = el.getBoundingClientRect();
        const key = Math.round((r.top + window.scrollY) / 10);                 // page position, so the row grouping does not depend on the scroll
        const n = rows.get(key) ?? 0; rows.set(key, n + 1);
        const bias = Math.min(n, STAGGER_CAP) * STAGGER;
        const p = r.width === 0 && r.height === 0 ? 0 : r.bottom < 0 ? 1 : Math.max(0, Math.min(1, (zStart - r.top) / zLen - bias));
        const it: Item = { el, target: p, cur: p, bias, shown: false };        // starts where the scroll position says: no animation on load, reload mid-page is correct at once
        el.classList.add("scr");
        items.push(it); paint(it); it.shown = true;
      });
      hashTarget();
      wake();
    };

    const t0 = window.setTimeout(init, 60);   // after hydration and the first layout
    const onHash = () => { hashTarget(); wake(); };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(wake) : null;   // layout shifts (fonts, images, accordions) re-evaluate
    ro?.observe(document.documentElement);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("pageshow", wake);
    window.addEventListener("load", wake);
    document.addEventListener("visibilitychange", wake);
    document.addEventListener("click", wake, true);   // tab switch / accordion open can bring hidden items into view without a scroll
    return () => {
      window.clearTimeout(t0); cancelAnimationFrame(raf); ro?.disconnect();
      window.removeEventListener("scroll", wake); window.removeEventListener("resize", wake);
      window.removeEventListener("hashchange", onHash); window.removeEventListener("pageshow", wake); window.removeEventListener("load", wake);
      document.removeEventListener("visibilitychange", wake); document.removeEventListener("click", wake, true);
      items.forEach((it) => { it.el.classList.remove("scr"); it.el.style.removeProperty("opacity"); it.el.style.removeProperty("transform"); it.el.style.removeProperty("filter"); });
    };
  }, []);
  return null;
}
