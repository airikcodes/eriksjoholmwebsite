"use client";

import { useEffect, useState } from "react";
import { Cormorant_Garamond } from "next/font/google";

// Same face as the hero name, so the spelled-out letters match the title that takes over from them.
const serif = Cormorant_Garamond({ weight: ["600", "700"], subsets: ["latin", "latin-ext"], display: "swap" });

const TEXT = "ERIK SJØHOLM";
const KEY = "es-intro-seen";

/**
 * White intro (2026-12-07): white screen -> the name spells out letter by letter in ink -> a dot ->
 * the white opens like a stage curtain onto the video -> the real hero title fades in where the letters stood.
 * Plays once per browser session; skipped for reduced motion, on click/key, and on later visits in the session.
 */
export default function HeroIntro() {
  const [phase, setPhase] = useState<"white" | "letters" | "dot" | "open" | "gone">("white");
  const [box, setBox] = useState<{ left: number; top: number; height: number; fs: string; ls: string; ws: string } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) { root.removeAttribute("data-intro"); setPhase("gone"); return; }

    root.setAttribute("data-intro", "on");
    const el = document.querySelector(".hero-name-text") as HTMLElement | null;
    if (el) {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      setBox({ left: r.left, top: r.top, height: r.height, fs: cs.fontSize, ls: cs.letterSpacing, ws: cs.wordSpacing });
    }
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const finish = () => {
      timers.forEach(clearTimeout);
      try { sessionStorage.setItem(KEY, "1"); } catch {}
      root.setAttribute("data-intro", "off");
      setPhase("gone");
      window.setTimeout(() => root.removeAttribute("data-intro"), 1200);
    };
    at(600,  () => setPhase("letters"));
    at(2350, () => setPhase("dot"));
    at(3150, () => setPhase("open"));
    at(4300, finish);
    const skip = () => { setPhase("open"); at(0, () => {}); timers.forEach(clearTimeout); window.setTimeout(finish, 700); };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => { timers.forEach(clearTimeout); window.removeEventListener("pointerdown", skip); window.removeEventListener("keydown", skip); };
  }, []);

  if (phase === "gone") return null;
  const open = phase === "open";
  const showLetters = phase !== "white";
  return (
    <div className="hi-root" aria-hidden="true">
      <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("${KEY}")==="1")document.documentElement.setAttribute("data-intro-skip","1")}catch(e){}` }} />
      <style>{`
        html[data-intro-skip] .hi-root { display: none; }
        html[data-intro="on"], html[data-intro="on"] body { overflow: hidden; }
        html[data-intro="on"] .hero-copy-pos > .hero-copy { opacity: 0; }
        html[data-intro="off"] .hero-copy-pos > .hero-copy { transition: opacity .9s ease .15s; }
        .hi-root { position: fixed; inset: 0; z-index: 9999; pointer-events: none; }
        .hi-half { position: absolute; top: 0; bottom: 0; width: 50.2%; background: #fff; transition: transform 1.05s cubic-bezier(.76,0,.24,1); }
        .hi-l { left: 0; } .hi-r { right: 0; }
        .hi-open .hi-l { transform: translateX(-101%); } .hi-open .hi-r { transform: translateX(101%); }
        .hi-name { position: absolute; white-space: nowrap; color: #1C1A17; line-height: 1; font-weight: 700; transition: opacity .35s ease; }
        .hi-open .hi-name, .hi-open .hi-dot { opacity: 0; }
        .hi-ch { display: inline-block; opacity: 0; transform: translateY(.18em); }
        .hi-run .hi-ch { animation: hiCh .7s cubic-bezier(.22,.61,.36,1) forwards; }
        @keyframes hiCh { to { opacity: 1; transform: none; } }
        .hi-dot { position: absolute; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #1C1A17; transform: scale(0); transition: opacity .35s ease; }
        .hi-dot-on { animation: hiDot .7s cubic-bezier(.34,1.56,.64,1) forwards; }
        @keyframes hiDot { to { transform: scale(1); } }
      `}</style>
      <div className={open ? "hi-open" : ""} style={{ position: "absolute", inset: 0 }}>
        <div className="hi-half hi-l" />
        <div className="hi-half hi-r" />
        {box && (
          <>
            <div
              className={`hi-name ${serif.className}${showLetters ? " hi-run" : ""}`}
              style={{ left: box.left, top: box.top, fontSize: box.fs, letterSpacing: box.ls, wordSpacing: box.ws }}
            >
              {TEXT.split("").map((c, i) => (
                <span key={i} className="hi-ch" style={{ animationDelay: `${i * 90}ms` }}>{c === " " ? " " : c}</span>
              ))}
            </div>
            <div
              className={`hi-dot${phase === "dot" || open ? " hi-dot-on" : ""}`}
              style={{ left: box.left + (innerWidth - 2 * box.left) / 2, top: box.top + box.height + 34 }}
            />
          </>
        )}
      </div>
    </div>
  );
}
