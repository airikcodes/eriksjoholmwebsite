"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * A reflection layer at the bottom of every page: a band across the bottom of the viewport (height --water-h)
 * shows a mirrored, softened copy of the page just above it, fading with depth. It is only *added* to the
 * page: the live content underneath and the progressive blur (GradientBlur, which sits on top) are unchanged.
 *
 * The reflection is a decorative clone of <main>: inert, aria-hidden, no ids, no media elements. It is
 * re-cloned (debounced) when the page changes, and only repositioned on scroll.
 */
// The page's own <main> — never the copy inside the water band (it comes first in the DOM, so a plain
// querySelector("main") would find the clone and clone the clone, which collapses to width 0).
/* EXPERIMENT (Erik, 2026-12-04): where the water lives.
   "carousel" = home page only: the reflection is a soft band directly under the story carousel (mirrors its current slide), part of the page layout,
                and there is no fixed band at the bottom of the viewport. Other pages keep the viewport band.
   "viewport" = the original fixed band at the bottom of the screen everywhere. Switch back by changing this one line. */
export const WATER_MODE: "carousel" | "viewport" = "carousel";
export const CAROUSEL_WATER_H = 96;   // px: height of the band under the carousel; the request heading simply moves down by this much (see globals.css "water: carousel mode")

function pageMain(): HTMLElement | null {
  return ([...document.querySelectorAll("main")] as HTMLElement[]).find((m) => !m.closest(".water")) ?? null;
}

export default function WaterReflection() {
  const bandRef = useRef<HTMLDivElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const band = bandRef.current, mirror = mirrorRef.current;
    if (!band || !mirror) return;
    // Water ripple (feDisplacementMap) on the mirror. Unreliable on HTML in Safari/iOS (WebKit): there the mirror keeps its plain soft blur.
    const ua = navigator.userAgent;
    const ios = /iP(hone|ad|od)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const safari = /^((?!chrome|chromium|android|crios|fxios).)*safari/i.test(ua);
    band.classList.toggle("water--ripple", !ios && !safari);
    const rootEl = document.documentElement;
    const carouselMode = WATER_MODE === "carousel" && rootEl.hasAttribute("data-home");
    if (carouselMode) { rootEl.setAttribute("data-water", "carousel"); rootEl.style.setProperty("--cw-h", `${CAROUSEL_WATER_H}px`); }
    let raf = 0, timer = 0, mainTop = 0, mainLeft = 0;
    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;

    // Homepage: the band's base crossfades from the hero's near-black to the section white as the white sections reach it.
    const tone = () => {
      const root = document.documentElement;
      if (carouselMode || !root.hasAttribute("data-home")) return;
      const bandH = band.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, (window.scrollY - 0.25 * bandH) / (1.2 * bandH)));
      const mix = (a: number, b: number) => Math.round(a + (b - a) * p);
      // Base surface = what is really above the line, continuously: dark where the hero / carousel photo is, cream where the
      // cream sections are, with soft edges. Painted as a vertical gradient (band top = the line, going down = further up the page),
      // so a mountain peak or section edge only changes the part of the water that actually reflects it. No hard theme switch.
      const line = window.innerHeight - bandH;
      const hero = [...document.querySelectorAll<HTMLElement>(".hero-section")].find((h) => !h.closest(".water"));
      const car = [...document.querySelectorAll<HTMLElement>(".live-carousel")].find((c) => !c.closest(".water"));
      const W = 22;
      // one layer per dark block: its colour with alpha = how much of that block is at this depth, limited to its own x-extent
      const layer = (el: HTMLElement | null | undefined, c: number[], x?: [number, number], k = 1) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const st: string[] = [];
        for (let d = 0; d <= bandH; d += 12) {
          const y = line - d;
          const cov = Math.max(0, Math.min(y + W, r.bottom) - Math.max(y - W, r.top)) / (2 * W);
          st.push(`rgba(${c[0]},${c[1]},${c[2]},${(cov * k).toFixed(3)}) ${d}px`);
        }
        const g = `linear-gradient(to bottom, ${st.join(",")})`;
        return x ? `${g} ${Math.round(x[0])}px 0 / ${Math.round(x[1])}px 100% no-repeat` : g;
      };
      const cr = car?.getBoundingClientRect();
      const layers = [layer(car, [22, 22, 22], cr ? [cr.left, cr.width] : undefined, 0.95), layer(hero, [10, 8, 6])].filter(Boolean);
      // over the carousel the reflection is clipped to its exact left/right edges (straight, crisp: the ripple would otherwise wobble them)
      const rip = mirror.parentElement;
      if (rip) rip.style.clipPath = cr && cr.bottom > line - bandH && cr.top < line ? `inset(0 ${Math.max(0, Math.round(window.innerWidth - cr.right))}px 0 ${Math.max(0, Math.round(cr.left))}px)` : "";
      root.style.setProperty("--water-grad", [...layers, "rgb(252,250,246)"].join(","));
      root.style.setProperty("--wp", p.toFixed(3));
      root.style.setProperty("--water-bg", `rgb(${mix(10, 252)},${mix(8, 250)},${mix(6, 246)})`);
    };
    tone();

    // The copy of the carousel must show the slide that is current NOW: mirror its classes (is-cur, is-seen) and scroll position.
    const syncCarousel = () => {
      const real = [...document.querySelectorAll<HTMLElement>(".live-carousel")].find((c) => !c.closest(".water"));
      const copy = mirror.querySelector<HTMLElement>(".live-carousel");
      if (!real || !copy) return;
      copy.className = real.className;
      const rs = real.querySelectorAll<HTMLElement>(".live-slide"), cs = copy.querySelectorAll<HTMLElement>(".live-slide");
      rs.forEach((el, i) => { if (cs[i] && cs[i].className !== el.className) cs[i].className = el.className; });
      const rt = real.querySelector<HTMLElement>(".live-track"), ct = copy.querySelector<HTMLElement>(".live-track");
      if (rt && ct) ct.scrollLeft = rt.scrollLeft;
    };
    const place = () => {
      raf = 0;
      tone();
      syncCarousel();
      if (carouselMode) {   // the band sits in the page flow right under the carousel: same left/width, top = the carousel's bottom edge (page coordinates)
        const car = [...document.querySelectorAll<HTMLElement>(".live-carousel")].find((c) => !c.closest(".water"));
        if (!car) { band.style.display = "none"; return; }
        const cr = car.getBoundingClientRect();
        const op = band.offsetParent as HTMLElement | null;
        let ox = -window.scrollX, oy = -window.scrollY;
        if ((op && op !== document.body && op !== document.documentElement) || getComputedStyle(document.body).position !== "static") { const r = (op ?? document.body).getBoundingClientRect(); ox = r.left; oy = r.top; }
        band.style.display = "";
        band.style.left = `${Math.round(cr.left - ox)}px`; band.style.top = `${Math.round(cr.bottom - oy)}px`; band.style.width = `${Math.round(cr.width)}px`;
        const rip = mirror.parentElement; if (rip) rip.style.clipPath = "";
        mirror.style.transform = `translate3d(${mainLeft - (cr.left + window.scrollX)}px, ${cr.bottom + window.scrollY - mainTop}px, 0) scaleY(-1)`;   // mirror axis = the carousel's bottom edge
        return;
      }
      const h = band.offsetHeight;
      const t = window.scrollY + window.innerHeight - h - mainTop;    // mirror axis = top edge of the band
      mirror.style.transform = `translate3d(${mainLeft}px, ${t}px, 0) scaleY(-1)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(place); };

    const rebuild = () => {
      const main = pageMain();
      mirror.textContent = "";
      if (!main) return;
      const r = main.getBoundingClientRect();
      mainTop = r.top + window.scrollY; mainLeft = r.left + window.scrollX;
      const clone = main.cloneNode(true) as HTMLElement;
      // Fixed elements belong to the viewport, not the page: inside the transformed mirror they would land at its
      // top-left corner, so drop them. Sticky ones stay in the layout (removing them would collapse grids) but
      // are un-stuck. Paired with the real elements by DOM order.
      const realEls = main.querySelectorAll<HTMLElement>("*");
      const cloneEls = clone.querySelectorAll<HTMLElement>("*");
      realEls.forEach((el, i) => {
        const pos = getComputedStyle(el).position;
        if (pos === "fixed") cloneEls[i]?.setAttribute("data-drop", "");   // out of flow: safe to drop
        else if (pos === "sticky") {                                        // in flow (e.g. year labels): keep it, just un-stick
          const c = cloneEls[i]; if (c) { c.style.position = "relative"; c.style.top = "auto"; }
        }
      });
      clone.querySelectorAll("[data-drop]").forEach((n) => n.remove());
      clone.querySelectorAll<HTMLVideoElement>("video[poster]").forEach((v) => {   // reflect the poster still of a clip (no media in the copy)
        const im = document.createElement("img"); im.src = v.getAttribute("poster") || ""; im.alt = ""; im.className = v.className; im.setAttribute("loading", "eager"); v.replaceWith(im);
      });
      clone.querySelectorAll("video, canvas, iframe, audio, script, noscript").forEach((n) => n.remove());
      clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
      clone.querySelectorAll("[for]").forEach((n) => n.removeAttribute("for"));
      clone.querySelectorAll("[autofocus]").forEach((n) => n.removeAttribute("autofocus"));
      clone.querySelectorAll("img").forEach((n) => { n.setAttribute("loading", "eager"); n.removeAttribute("srcset"); });
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("inert", "");
      clone.style.width = `${r.width}px`;
      clone.style.pointerEvents = "none";
      mirror.appendChild(clone);
      place();
    };
    const schedule = () => { window.clearTimeout(timer); timer = window.setTimeout(rebuild, 350); };

    schedule();
    window.addEventListener("scroll", onScroll, { passive: true });
    const realTrack = [...document.querySelectorAll<HTMLElement>(".live-track")].find((t) => !t.closest(".water"));
    realTrack?.addEventListener("scroll", onScroll, { passive: true });
    const realCar = realTrack?.closest(".live-carousel");
    let mo2: MutationObserver | null = null;
    if (realCar) { mo2 = new MutationObserver(onScroll); mo2.observe(realCar, { attributes: true, attributeFilter: ["class"], subtree: true }); }
    window.addEventListener("resize", schedule);
    const main = pageMain();
    if (main) {
      mo = new MutationObserver(schedule);
      mo.observe(main, { childList: true, subtree: true, characterData: true });
      ro = new ResizeObserver(schedule);
      ro.observe(main);
    }
    return () => {
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", schedule);
      window.clearTimeout(timer); if (raf) cancelAnimationFrame(raf);
      mo?.disconnect(); ro?.disconnect(); realTrack?.removeEventListener("scroll", onScroll); mo2?.disconnect();
      if (carouselMode) { rootEl.removeAttribute("data-water"); rootEl.style.removeProperty("--cw-h"); band.removeAttribute("style"); }
      document.documentElement.style.removeProperty("--wp"); document.documentElement.style.removeProperty("--water-bg"); document.documentElement.style.removeProperty("--water-grad");
    };
  }, [pathname]);

  return (
    <>
      <div ref={bandRef} className="water" aria-hidden="true">
        <div className="water-ripple">
          <div ref={mirrorRef} className="water-mirror" />
        </div>
        <svg width="0" height="0" focusable="false" style={{ position: "absolute" }} aria-hidden="true">
          <filter id="water-ripple" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.005 0.085" numOctaves="1" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      </div>
    </>
  );
}
