"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HeroName from "@/components/HeroName";
import { HERO_INNER_RE, barTabFor } from "@/lib/hero-routes";

/* 2026-12-10: the landing shell on every inner page: full-screen hero (the persistent video behind + the name), then the sticky bar,
   then the page itself (children of the layout). The home page renders its own hero and bar (components/SongsStories.tsx); this
   component stays silent there. The bar words lead back to the home tabs; the page you are on lights its word. */

export type InnerBarLabels = { songs: string; concerts: string; stories: string; info: string; tabsLabel: string; tagline: string };

export default function InnerHero({ labels }: { labels: InnerBarLabels }) {
  const pathname = usePathname();
  const inner = HERO_INNER_RE.test(pathname);
  const prev = useRef<string | null>(null);
  const click = useRef<{ y: number; t: number; hash: string } | null>(null);

  // 2026-12-10 (Erik): moving between the landing and its inner pages must feel like staying in the same place: the hero does not
  // move, only what sits under the bar changes. So the scroll position you had when you clicked is kept (the bar stays where it is).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin) return;
      click.current = { y: window.scrollY, t: Date.now(), hash: a.hash };
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const before = prev.current;
    prev.current = pathname;
    const c = click.current;
    const landing = (p: string) => HERO_INNER_RE.test(p) || /^\/([a-z]{2})?\/?$/.test(p);
    if (before === null || before === pathname || !c || Date.now() - c.t > 4000 || !landing(before) || !landing(pathname)) return;
    // 2026-12-10: a bar word (/#info, /#concerts, /#stories) must land on the open tab with its bar and content in view: SongsStories scrolls there itself, so do not pin the old scroll position over it
    if (c.hash) return;
    const y = c.y;
    let stop = false;
    const cancel = () => { stop = true; };
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, { passive: true, once: true });
    const go = () => {
      if (stop) return;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void; resize?: () => void } }).__lenis;
      lenis?.resize?.();   // the new page is taller/shorter than the old one: let the smooth-scroller re-measure first
      window.scrollTo(0, y);
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    };
    go();
    requestAnimationFrame(() => { go(); requestAnimationFrame(go); });
    const ts = [120, 350, 800].map((ms) => window.setTimeout(go, ms));   // the page below keeps growing while its images load
    return () => { ts.forEach(window.clearTimeout); window.removeEventListener("wheel", cancel); window.removeEventListener("touchstart", cancel); };
  }, [pathname]);

  if (!inner) return null;
  const m = pathname.match(/^\/([a-z]{2})(?:\/|$)/);
  const home = m ? `/${m[1]}` : "";
  const active = barTabFor(pathname);
  const items: { id: "songs" | "concerts" | "stories" | "info"; label: string; href: string }[] = [
    { id: "songs", label: labels.songs, href: `${home}/#songs` },
    { id: "concerts", label: labels.concerts, href: `${home}/#concerts` },
    { id: "stories", label: labels.stories, href: `${home}/#stories` },
    { id: "info", label: labels.info, href: `${home}/#info` },
  ];
  return (
    <>
      <section id="site-hero" className="hero-section relative flex flex-col items-center justify-center" style={{ minHeight: "100svh", zIndex: 2, position: "relative", padding: "4rem clamp(1.25rem, 5vw, 1.5rem)" }}>
        <div className="hero-copy-pos">
          <div className="hero-copy hero-copy--center">
            <HeroName />
            <p className="hw-sr">{labels.tagline}</p>
          </div>
        </div>
      </section>
      <div id="site-bar-gap" className="site-bar-gap" aria-hidden="true" />
      <nav className="site-bar" aria-label={labels.tabsLabel}>
        {items.map((it) => (
          <Link key={it.id} href={it.href} className="ss-tab" aria-current={active === it.id ? "page" : undefined} scroll={false}>{it.label}</Link>
        ))}
      </nav>
    </>
  );
}
