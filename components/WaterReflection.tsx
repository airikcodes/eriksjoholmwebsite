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
export const WATER_MODE: "carousel" | "viewport" = "viewport";
export const CAROUSEL_WATER_H = 150;   // px: height of the reflection; it fades out before the request heading
export const CAROUSEL_WATER_GAP = 96;   // px: the carousel margin the band starts in (the heading only moves down by this much)
/* Live reflection (carousel mode): the bottom rows of the current slide (video frame or photo) are drawn flipped into a small canvas, and a slow
   sideways sine ripple that is zero at the surface and grows with depth is added row by row. During the slide crossfade the canvas crossfades too
   (it reads the real slide's opacity, so it uses the same XFADE_MS / EASE as the carousel). */
const LIVE_FPS = 30;            // redraw rate of the reflection
const LIVE_SCALE = 0.5;         // canvas resolution relative to CSS px (it is blurred anyway)
const RIPPLE_PX = 5;            // max sideways shift at the bottom of the band (canvas px); 0 at the surface so the join is seamless
const RIPPLE_SPEED = 1.1;       // ripple drift, radians per second
const FLARE_SIDE = 0.12;        // perspective: by the bottom the reflection is this much wider on EACH side (fraction of the carousel width); exactly flush at the surface
const FLARE_POW = 0.85;         // < 1: it opens up quickly near the surface and flattens out (a gentle curve, like a sun path on water)
const STRETCH = 0.4;            // rows get taller (source rows per band row shrink) towards the viewer by this much at the bottom
const EDGE_PX = 12;             // soft, rippling side edge (canvas px at the bottom; 0 at the surface so the join stays crisp)
const COVER_SCRIM = 0.36;       // same flat darkening as the cover slide
const PHOTO_SCRIM = 0.5;        // darkening of photo slides (their caption gradient)   // px: height of the band under the carousel; the request heading simply moves down by this much (see globals.css "water: carousel mode")

function pageMain(): HTMLElement | null {
  return ([...document.querySelectorAll("main")] as HTMLElement[]).find((m) => !m.closest(".water")) ?? null;
}

export default function WaterReflection() {
  const bandRef = useRef<HTMLDivElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const band = bandRef.current, mirror = mirrorRef.current;
    if (!band || !mirror) return;
    if (document.documentElement.hasAttribute("data-bottom")) return;   // BOTTOM_MODE "blur" (lib/bottom-mode.ts): no water, no clone, no canvas work at all
    // Water ripple (feDisplacementMap) on the mirror. Unreliable on HTML in Safari/iOS (WebKit): there the mirror keeps its plain soft blur.
    const ua = navigator.userAgent;
    const ios = /iP(hone|ad|od)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const safari = /^((?!chrome|chromium|android|crios|fxios).)*safari/i.test(ua);
    band.classList.toggle("water--ripple", !ios && !safari);
    const rootEl = document.documentElement;
    const carouselMode = WATER_MODE === "carousel" && rootEl.hasAttribute("data-home");
    if (carouselMode) { rootEl.setAttribute("data-water", "carousel"); rootEl.style.setProperty("--cw-h", `${CAROUSEL_WATER_H}px`); rootEl.style.setProperty("--cw-gap", `${CAROUSEL_WATER_GAP}px`); }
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
    // ---- live canvas reflection (carousel mode) ----
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const posters = new Map<string, HTMLImageElement>();
    type Src = { el: CanvasImageSource; w: number; h: number; px: number; py: number };
    const sourceOf = (slide: HTMLElement): Src | null => {
      const v = slide.querySelector<HTMLVideoElement>("video.live-video");
      const el = v ?? slide.querySelector<HTMLImageElement>(".live-photo img");
      if (!el) return null;
      const op = getComputedStyle(el).objectPosition.split(" ").map((x) => parseFloat(x) / 100);
      const px = Number.isFinite(op[0]) ? op[0] : 0.5, py = Number.isFinite(op[1]) ? op[1] : 0.5;
      if (v) {
        if (v.readyState >= 2 && v.videoWidth) return { el: v, w: v.videoWidth, h: v.videoHeight, px, py };
        const url = v.getAttribute("poster");   // not playing yet (or reduced motion): its poster still, no gap, no flash once it plays
        if (!url) return null;
        let im = posters.get(url);
        if (!im) { im = new Image(); im.src = url; posters.set(url, im); }
        return im.complete && im.naturalWidth ? { el: im, w: im.naturalWidth, h: im.naturalHeight, px, py } : null;
      }
      const im = el as HTMLImageElement;
      return im.complete && im.naturalWidth ? { el: im, w: im.naturalWidth, h: im.naturalHeight, px, py } : null;
    };
    const layers: HTMLCanvasElement[] = [];
    const edgeGrad: { l?: CanvasGradient; r?: CanvasGradient } = {};
    const drawSlide = (main: CanvasRenderingContext2D, slide: HTMLElement, alpha: number, t: number, li: number) => {
      const src = sourceOf(slide); if (!src) return;
      const W = slide.offsetWidth, H = slide.offsetHeight; if (!W || !H) return;   // the slide box is what the photo covers (.live-photo has no height of its own)
      const cW = main.canvas.width, cH = main.canvas.height;
      const lc = layers[li] ?? (layers[li] = document.createElement("canvas"));
      if (lc.width !== cW || lc.height !== cH) { lc.width = cW; lc.height = cH; }
      const ctx = lc.getContext("2d"); if (!ctx) return;
      ctx.globalCompositeOperation = "source-over"; ctx.clearRect(0, 0, cW, cH);
      const scale = Math.max(W / src.w, H / src.h);
      const offX = (W - src.w * scale) * src.px, offY = (H - src.h * scale) * src.py;
      const fw = W * LIVE_SCALE;                                  // the carousel's width in canvas px (the face of the reflection at the surface)
      const k0 = CAROUSEL_WATER_H / cH;                           // box px per canvas px at the surface (1:1)
      const sw = W / scale, sx0 = -offX / scale;
      if (!edgeGrad.l) {
        edgeGrad.l = ctx.createLinearGradient(0, 0, EDGE_PX, 0); edgeGrad.l.addColorStop(0, "rgba(0,0,0,1)"); edgeGrad.l.addColorStop(1, "rgba(0,0,0,0)");
        edgeGrad.r = ctx.createLinearGradient(0, 0, EDGE_PX, 0); edgeGrad.r.addColorStop(0, "rgba(0,0,0,0)"); edgeGrad.r.addColorStop(1, "rgba(0,0,0,1)");
      }
      for (let y = 0; y < cH; y++) {                                // row y shows the box row (H - off): the surface row is the slide's last row, then further up, a little more stretched
        const d = y / cH;
        const kk = k0 * (1 - STRETCH * d), off = k0 * (y - (STRETCH * y * y) / (2 * cH));
        const dx = RIPPLE_PX * Math.pow(d, 0.8) * (Math.sin(y * 0.55 + t * RIPPLE_SPEED) + 0.55 * Math.sin(y * 1.25 - t * RIPPLE_SPEED * 0.8)) * (W / cW / scale);
        const sx = Math.max(0, Math.min(src.w - sw, sx0 + dx));
        const sh = kk / scale, sy = Math.max(0, Math.min(src.h - sh, (H - off - kk - offY) / scale));
        const dw = fw * (1 + 2 * FLARE_SIDE * Math.pow(d, FLARE_POW));   // perspective: wider the closer to the viewer
        const sh2 = Math.sin(y * 0.9 + t * RIPPLE_SPEED * 1.3) * 1.5 * d;   // shimmer of the border
        const x0 = (cW - dw) / 2 + sh2;
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(src.el, sx, sy, sw, sh, x0, y, dw, 1);
        const e = EDGE_PX * d;                                     // soft side edge, growing with depth
        if (e > 0.5) {
          ctx.globalCompositeOperation = "destination-out";
          ctx.save(); ctx.translate(x0, y); ctx.scale(e / EDGE_PX, 1); ctx.fillStyle = edgeGrad.l!; ctx.fillRect(0, 0, EDGE_PX, 1); ctx.restore();
          ctx.save(); ctx.translate(x0 + dw - e, y); ctx.scale(e / EDGE_PX, 1); ctx.fillStyle = edgeGrad.r!; ctx.fillRect(0, 0, EDGE_PX, 1); ctx.restore();
        }
      }
      ctx.globalCompositeOperation = "source-atop";                // darken only where the picture is (never the empty sides)
      ctx.globalAlpha = slide.classList.contains("live-slide--textcover") ? COVER_SCRIM : PHOTO_SCRIM;
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cW, cH);
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
      main.globalAlpha = alpha; main.drawImage(lc, 0, 0); main.globalAlpha = 1;
    };
    const render = (now: number) => {
      const cv = liveRef.current, car = [...document.querySelectorAll<HTMLElement>(".live-carousel")].find((c) => !c.closest(".water"));
      const ctx = cv?.getContext("2d"); if (!cv || !ctx || !car) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const cur = car.querySelector<HTMLElement>(".live-slide.is-cur"), out = car.querySelector<HTMLElement>(".live-slide.is-leaving");
      const t = reduced ? 0 : now / 1000;
      if (out) drawSlide(ctx, out, 1, t, 0);                                                    // the old slide stays solid underneath, like the carousel
      if (cur) drawSlide(ctx, cur, out ? parseFloat(getComputedStyle(cur).opacity) || 0 : 1, t, 1);   // the new one fades in with the carousel's own transition
    };
    const live = (() => {
      let lraf = 0, last = 0, visible = true;
      const tick = (now: number) => {
        lraf = 0;
        if (!visible || document.hidden || reduced) return;
        if (now - last >= 1000 / LIVE_FPS) { last = now; render(now); }
        lraf = requestAnimationFrame(tick);
      };
      const kick = () => { if (reduced) { render(0); return; } if (visible && !document.hidden && !lraf) lraf = requestAnimationFrame(tick); };
      return { kick, setVisible: (v: boolean) => { visible = v; kick(); }, stop: () => { if (lraf) cancelAnimationFrame(lraf); lraf = 0; } };
    })();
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
        // whole pixels, rounded so the band overlaps the carousel by a fraction of a pixel rather than leaving a gap: flush on the left, right and bottom edge
        const L = Math.floor(cr.left), R = Math.ceil(cr.right), B = Math.floor(cr.bottom);
        const fl = Math.round((R - L) * FLARE_SIDE);                // the band is wider than the carousel by the flare on each side
        band.style.left = `${L - fl - Math.round(ox)}px`; band.style.top = `${B - Math.round(oy)}px`; band.style.width = `${R - L + 2 * fl}px`;
        const cv = liveRef.current;
        if (cv) { const w = Math.max(2, Math.round((R - L + 2 * fl) * LIVE_SCALE)), h = Math.max(2, Math.round(CAROUSEL_WATER_H * LIVE_SCALE)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }
        live.kick();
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
      if (carouselMode) { place(); return; }   // carousel mode draws the live canvas instead of cloning the page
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
    let liveIo: IntersectionObserver | null = null; const liveTimers: number[] = [];
    const onVis = () => live.kick();
    if (carouselMode) {
      liveIo = new IntersectionObserver(([e]) => live.setVisible(e.isIntersecting), { rootMargin: "150px 0px" });
      if (realCar) liveIo.observe(realCar);
      document.addEventListener("visibilitychange", onVis);
      if (reduced) [300, 1200, 3000].forEach((ms) => liveTimers.push(window.setTimeout(() => render(0), ms)));   // static: redraw once things have loaded
    }
    const main = pageMain();
    if (main) {
      mo = new MutationObserver(schedule);
      mo.observe(main, { childList: true, subtree: true, characterData: true });
      ro = new ResizeObserver(schedule);
      ro.observe(main);
    }
    return () => {
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", schedule);
      live.stop(); liveIo?.disconnect(); document.removeEventListener("visibilitychange", onVis); liveTimers.forEach((x) => window.clearTimeout(x));
      window.clearTimeout(timer); if (raf) cancelAnimationFrame(raf);
      mo?.disconnect(); ro?.disconnect(); realTrack?.removeEventListener("scroll", onScroll); mo2?.disconnect();
      if (carouselMode) { rootEl.removeAttribute("data-water"); rootEl.style.removeProperty("--cw-h"); band.removeAttribute("style"); }
      document.documentElement.style.removeProperty("--wp"); document.documentElement.style.removeProperty("--water-bg"); document.documentElement.style.removeProperty("--water-grad");
    };
  }, [pathname]);

  return (
    <>
      <div ref={bandRef} className="water" aria-hidden="true">
        <canvas ref={liveRef} className="water-live" />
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
