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

    // Homepage: the band's base crossfades from the hero's near-black to the section white as the white sections reach it.
    const tone = () => {
      const root = document.documentElement;
      if (!root.hasAttribute("data-home")) return;
      const bandH = band.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, (window.scrollY - 0.25 * bandH) / (1.2 * bandH)));
      const mix = (a: number, b: number) => Math.round(a + (b - a) * p);
      // Base surface = what is really above the line, continuously: dark where the hero / carousel photo is, cream where the
      // cream sections are, with soft edges. Painted as a vertical gradient (band top = the line, going down = further up the page),
      // so a mountain peak or section edge only changes the part of the water that actually reflects it. No hard theme switch.
      const line = window.innerHeight - bandH;
      const segs: { a: number; b: number; c: number[] }[] = [];
      const hero = document.querySelector<HTMLElement>(".hero-section");
      if (hero) { const r = hero.getBoundingClientRect(); segs.push({ a: r.top, b: r.bottom, c: [10, 8, 6] }); }
      const car = [...document.querySelectorAll<HTMLElement>(".live-carousel")].find((c) => !c.closest(".water"));
      if (car) { const r = car.getBoundingClientRect(); segs.push({ a: r.top, b: r.bottom, c: [22, 22, 22] }); }
      const cream = [252, 250, 246], W = 22, stops: string[] = [];
      for (let d = 0; d <= bandH; d += 12) {
        const y = line - d;   // source row reflected at depth d
        let cr = 0, col = [0, 0, 0];
        for (const sg of segs) {
          const cov = Math.max(0, Math.min(y + W, sg.b) - Math.max(y - W, sg.a)) / (2 * W);
          if (cov > 0) { cr += cov; col = col.map((v, k) => v + cov * sg.c[k]); }
        }
        cr = Math.min(1, cr);
        const rgb = cream.map((v, k) => Math.round(v * (1 - cr) + col[k]));
        stops.push(`rgb(${rgb[0]},${rgb[1]},${rgb[2]}) ${d}px`);
      }
      root.style.setProperty("--water-grad", `linear-gradient(to bottom, ${stops.join(",")})`);
      root.style.setProperty("--wp", p.toFixed(3));
      root.style.setProperty("--water-bg", `rgb(${mix(10, 252)},${mix(8, 250)},${mix(6, 246)})`);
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
      window.clearTimeout(timer); if (raf) cancelAnimationFrame(raf);
      mo?.disconnect(); ro?.disconnect();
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
