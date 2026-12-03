"use client";

// Very quiet scroll cue at the bottom of the hero: thin chevron, low opacity, slow bob (off with reduced motion).
export default function HeroScrollCue({ label, target = "listen" }: { label: string; target?: string }) {
  function go(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = document.getElementById(target);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  return (
    <a href={`#${target}`} onClick={go} aria-label={label} className="hero-cue">
      <svg width="26" height="14" viewBox="0 0 18 11" fill="none" aria-hidden="true">
        <path d="M1 1.5L9 9L17 1.5" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
