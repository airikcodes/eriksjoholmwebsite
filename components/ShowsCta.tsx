"use client";

// Call to action under the show cards: glides to the booking section (Lenis when present, plain anchor otherwise).
export default function ShowsCta({ label, target = "book" }: { label: string; target?: string }) {
  function go(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = document.getElementById(target);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement | number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el, reduce ? { immediate: true } : { duration: 1.2 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${target}`);
  }
  return (
    <p className="shows-cta">
      <a href={`#${target}`} onClick={go} className="ts-btn shows-cta-btn">{label}</a>
    </p>
  );
}
