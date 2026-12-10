import type { Metadata } from "next";
import { pageMeta } from '@/lib/page-meta';
import Link from "next/link";
import { notFound } from "next/navigation";
import NextPage from '@/components/NextPage';
import RevealSection from "@/components/RevealSection";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { PROSE_BOX } from '@/lib/layout';

import LiveCarousel from '@/components/LiveCarousel';
import { DEFAULT_LOCALE } from '@/lib/locales';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'about', { canonical: 'https://eriksjoholm.com/about', ogType: 'profile', twitter: true });
}

export default async function About({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const a = t.about;

  return (
    <main className="min-h-screen jx" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)", ['--banner-h' as string]: '0px' } as React.CSSProperties}>

      {/* Fixed background */}
      <link rel="preload" as="image" href="/images/banners/about-hero.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(/images/banners/about-hero.jpg)",
          backgroundSize: "cover", backgroundPosition: "50% 30%",   // DRAFT for Erik: Erik with a fellow storyteller in the dunes (replaces the old solo portrait banner)
          opacity: 'calc(0.08 * var(--ghost-k))',
          filter: 'var(--ghost-filter)',
          mixBlendMode: 'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }} />
        {/* Scrim: bg-03.jpg is a high-contrast spotlit portrait, so even at
            low opacity its bright areas show through enough to reduce
            legibility of the bio text sitting on top. A flat dark overlay
            keeps the texture while guaranteeing text contrast, matching the
            scrim pattern used on individual work pages (AlbumBg). */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(var(--page-rgb),0.55)" }} />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <div className="about-col" style={{ ...PROSE_BOX, marginLeft: "auto" }}>

          <h1 className="sr-only">{t.nav.about}</h1>
          <div style={{ paddingTop: "clamp(5.5rem, 11vh, 7rem)" }} />

          {/* ── Story carousel: same width as the bio text, centred, sits above it ── */}
          <style>{`.page-photo-wrap{display:none !important}.about-col .live-carousel{margin:0 0 clamp(2rem,5vw,3.5rem) !important;background:#161616}html[data-home] .about-col .live-carousel--bars:not(.live-carousel--projected){width:100% !important;max-width:none !important;margin-left:0 !important;margin-right:0 !important}.about-col .live-carousel--bars:not(.live-carousel--projected) .live-slide{aspect-ratio:3 / 2 !important;height:auto !important;min-height:0 !important;max-height:none !important}@media (max-width:699px){.about-col .live-carousel--bars:not(.live-carousel--projected) .live-slide{aspect-ratio:4 / 5 !important}}.about-col .live-carousel--bars:not(.live-carousel--projected) .live-cap{padding:0 3.25rem clamp(1.5rem,6%,2.75rem) !important}html .about-col .live-carousel--bars:not(.live-carousel--projected) .live-cap-text,html .about-col .live-carousel--bars:not(.live-carousel--projected) .live-cap .live-cover--text .live-cap-text{font-size:clamp(1.05rem,2.4vw,1.55rem) !important;line-height:1.28 !important;font-weight:500 !important;max-width:34rem !important;white-space:normal !important}@media (max-width:699px){.about-col .live-carousel--bars:not(.live-carousel--projected) .live-cap{padding:0 1.25rem 1.5rem !important}}`}</style>
          <LiveCarousel
              c={{ label: t.book.carouselLabel, prev: t.book.carouselPrev, next: t.book.carouselNext, dot: t.book.carouselDot }}
              intro={{ lines: t.homeIntro.story, links: t.homeIntro.links, href: "", hrefConcerts: locale === DEFAULT_LOCALE ? "/#stories" : `/${locale}#stories`, hrefContact: locale === DEFAULT_LOCALE ? "/contact" : `/${locale}/contact`, slide: t.homeIntro.slide, cover: t.homeIntro.cover, coverMore: (t.homeIntro as { coverMore?: string }).coverMore }}
            />


          {/* ── Bio ── */}
          <RevealSection>
            <div style={{ paddingTop: "1.5rem", paddingBottom: "5rem" }}>

              <h2 style={{ fontFamily: "var(--font-inter)", fontSize: "1.15rem", fontWeight: 600, letterSpacing: "0.01em", textTransform: "uppercase", lineHeight: 1.2, color: "var(--color-ink-primary)", marginBottom: "1.75rem" }}>{a.biography}</h2>

              <p
                style={{ fontFamily: "var(--font-inter)", fontSize: "1rem", color: "var(--color-ink-primary)", lineHeight: 1.9 }}
              >
                {a.bio1}
              </p>

              <div className="space-y-8" style={{ marginTop: "2.5rem" }}>
                <p style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "1rem",
                  color: "var(--color-ink-body)",
                  lineHeight: 1.9,
                }}>
                  {a.bio2}
                </p>

                <p style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "1rem",
                  color: "var(--color-ink-body)",
                  lineHeight: 1.9,
                  marginTop: "2rem",   /* 2026-12-09 QA: the space-y-8 utility on the wrapper has no effect here, so the two paragraphs ran together */
                }}>
                  {a.bio3}
                </p>
              </div>

            </div>
          </RevealSection>

          {/* ── Links: plain information list, one row per group (label left, links right), after esdevlin.com/information (Erik, 2026-12-07) ── */}
          <RevealSection>
            <h2 className="sr-only">{a.findTheWork}</h2>
            <style>{`.info-list{border-top:1px solid rgba(var(--fg-rgb),0.12);margin-bottom:8rem}.info-row{display:grid;grid-template-columns:minmax(6.5rem,9rem) 1fr;gap:1rem 2rem;padding:1.15rem 0;border-bottom:1px solid rgba(var(--fg-rgb),0.12);font-family:var(--font-inter);font-size:.95rem;line-height:1.5}.info-label{font-family:var(--font-inter) !important;font-size:1.15rem;font-weight:600;letter-spacing:.01em;text-transform:uppercase;color:var(--color-ink-primary)}.info-links{display:flex;flex-wrap:wrap;gap:.35rem 1.75rem}.info-links a{color:var(--color-ink-primary);text-decoration:none;text-underline-offset:.25em;text-decoration-thickness:1px}.info-links a:hover{text-decoration:underline}.info-cv,.info-cv:hover{background:none !important;background-color:transparent !important;color:var(--color-ink-primary) !important;box-shadow:none !important}@media (max-width:480px){.info-links{column-gap:1rem !important}}`}</style>
            <div className="info-list">
              <div className="info-row">
                <span className="info-label">{a.contact}</span>
                <span className="info-links"><a href="mailto:erik@eriksjoholm.com">erik@eriksjoholm.com</a><a href="/files/Erik-Sjoholm-CV.pdf" download>↓ {a.downloadCv}</a></span>
              </div>
              <div className="info-row">
                <span className="info-label">{a.follow}</span>
                <span className="info-links">
                  <a href="https://www.instagram.com/eriksjoholmofficial" target="_blank" rel="noopener noreferrer">Instagram</a>
                  <a href="https://facebook.com/eriksjoholmffofficial/" target="_blank" rel="noopener noreferrer">Facebook</a>
                  <a href="https://www.youtube.com/eriksjoholmofficial" target="_blank" rel="noopener noreferrer">YouTube</a>
                  <a href="https://www.linkedin.com/in/eriksjoholmofficial1717/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </span>
              </div>
            </div>
          </RevealSection>

          <NextPage current="about" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
