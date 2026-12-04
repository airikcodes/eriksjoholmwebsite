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
    let raf = 0, timer = 0, mainTop = 0, mainLeft = 0;
    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;

    // Homepage: the water base follows the theme of the section at the bottom edge of the viewport
    // (data-section-theme="dark" | "light"; no attribute = light). Dark = pure black #000 (the carousel section), light = the page cream.
    // The change cross-fades over ~400ms (instant with reduced motion). --wp (0 dark .. 1 light) also drives the waterline.
    let pCur = -1, tTarget = 1, toneRaf = 0, lastT = 0;
    const DARK = [0, 0, 0], LIGHT = [252, 250, 246];
    const apply = (p: number) => {
      const root = document.documentElement;
      const mix = (i: number) => Math.round(DARK[i] + (LIGHT[i] - DARK[i]) * p);
      root.style.setProperty("--wp", p.toFixed(3));
      root.style.setProperty("--water-bg", `rgb(${mix(0)},${mix(1)},${mix(2)})`);
    };
    const darkAtBottom = () => {
      const y = window.innerHeight - 2;
      const secs = ([...document.querySelectorAll('[data-section-theme="dark"]')] as HTMLElement[]).filter((e) => !e.closest(".water"));
      for (const el of secs) {
        const r = el.getBoundingClientRect();
        let bottom = r.bottom;
        if (el.classList.contains("home-carousel")) {   // the mountain rises into the carousel's black room: dark until its snow takes over (ridge mid-height)
          const rg = ([...document.querySelectorAll(".ridge")] as HTMLElement[]).find((e) => !e.closest(".water"));
          if (rg) { const rr = rg.getBoundingClientRect(); bottom = rr.top + rr.height * 0.5; }
        }
        if (r.top <= y && y < bottom) return true;
      }
      return false;
    };
    const tone = () => {
      if (!document.documentElement.hasAttribute("data-home")) return;
      tTarget = darkAtBottom() ? 0 : 1;
      if (pCur < 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { pCur = tTarget; apply(pCur); return; }
      if (pCur === tTarget || toneRaf) return;
      lastT = performance.now();
      const step = (now: number) => {
        const dt = now - lastT; lastT = now;
        const d = tTarget - pCur, mv = dt / 400;
        pCur = Math.abs(d) <= mv ? tTarget : pCur + Math.sign(d) * mv;
        apply(pCur);
        toneRaf = pCur === tTarget ? 0 : requestAnimationFrame(step);
      };
      toneRaf = requestAnimationFrame(step);
    };
    tone();

    const place = () => {
      raf = 0;
      tone();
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
      window.clearTimeout(timer); if (raf) cancelAnimationFrame(raf); if (toneRaf) cancelAnimationFrame(toneRaf);
      mo?.disconnect(); ro?.disconnect();
      document.documentElement.style.removeProperty("--wp"); document.documentElement.style.removeProperty("--water-bg");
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
