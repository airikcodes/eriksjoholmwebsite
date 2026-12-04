import Wordmark from "@/components/Wordmark";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import NextPage from '@/components/NextPage';
import BackNav from "@/components/BackNav";
import RevealSection from "@/components/RevealSection";
import { getDictionary, hasLocale } from "@/lib/dictionaries";

export const metadata: Metadata = {
  title: "About — Erik Sjøholm",
  description:
    "Singer-songwriter and storyteller from Ostrobothnia, the Swedish-speaking coast of Finland, based in Luzern, Switzerland. Shaped by Lennon, Buckley, Mitchell, and Rice.",
  alternates: { canonical: "https://eriksjoholm.com/about" },
  openGraph: {
    title: "About — Erik Sjøholm",
    description:
      "Singer-songwriter from Ostrobothnia, Finland, based in Luzern, Switzerland.",
    url: "https://eriksjoholm.com/about",
    images: [{ url: "/images/portrait.jpg", width: 800, height: 800, alt: "Erik Sjøholm" }],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "About — Erik Sjøholm",
    description: "Singer-songwriter from Ostrobothnia, Finland, based in Luzern, Switzerland.",
    images: ["/images/portrait.jpg"],
  },
};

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
    <main className="min-h-screen" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)" }}>

      {/* Fixed background */}
      <link rel="preload" as="image" href="/images/banners/about.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(/images/banners/about.jpg)",
          backgroundSize: "cover", backgroundPosition: "50% 40%",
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
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 1.5rem" }}>

          {/* ── Back navigation ── */}
          <div style={{ paddingTop: "5.5rem" }}>
            <BackNav />
          </div>

          {/* ── Portrait & name ── */}
          <div className="flex flex-col items-center text-center" style={{ paddingBottom: "5rem" }}>
            <div style={{
              width: "clamp(120px, 28vw, 160px)",
              height: "clamp(120px, 28vw, 160px)",
              borderRadius: "50%",
              overflow: "hidden",
              border: "1px solid rgba(200,146,42,0.25)",
              marginBottom: "2.25rem",
              flexShrink: 0,
            }}>
              <Image
                src="/images/portrait.jpg"
                alt="Erik Sjøholm"
                width={160}
                height={160}
                priority
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            {/* Page title in the same place and style as every other inner page (large serif, white, bottom-left on the photo) */}
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{ fontSize: "clamp(3rem, 9vw, 6rem)", color: "var(--color-ink-primary)", letterSpacing: "0.02em", lineHeight: 0.95 }}
            >
              {t.nav.about}
            </h1>
            {/* The big ERIK SJØHOLM mark and subtitle: kept, lifted above the title so they never collide (see .about-mark in globals.css) */}
            <div className="about-mark" aria-label="Erik Sjøholm">
              <div style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300, fontSize: "clamp(2.6rem, 7vw, 5.5rem)", letterSpacing: "0.04em", lineHeight: 1.05 }}>
                <Wordmark height="0.62em" />
              </div>
              <p style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.7rem",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                marginTop: "1.25rem",
              }}>
                {a.subtitle}
              </p>
            </div>
          </div>

          {/* ── Bio ── */}
          <RevealSection>
            <div style={{ borderTop: "1px solid rgba(var(--fg-rgb),0.07)", paddingTop: "5rem", paddingBottom: "5rem" }}>

              <p
                className="font-[family-name:var(--font-cormorant)] font-light leading-relaxed"
                style={{ fontSize: "clamp(1.15rem, 2.8vw, 1.55rem)", color: "var(--color-ink-primary)" }}
              >
                {a.bio1}
              </p>

              <span className="block" style={{ width: "2rem", height: "1px", background: "#C8922A", margin: "3rem 0" }} />

              <div className="space-y-8">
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
                }}>
                  {a.bio3}
                </p>
              </div>

              {/* Pull quote */}
              <blockquote
                className="font-[family-name:var(--font-cormorant)] font-light italic"
                style={{
                  fontSize: "clamp(1.1rem, 2.5vw, 1.45rem)",
                  color: "var(--accent-ink)",
                  borderLeft: "1px solid rgba(200,146,42,0.35)",
                  paddingLeft: "1.5rem",
                  marginTop: "3.5rem",
                  lineHeight: 1.6,
                }}
              >
                &ldquo;{a.pullQuote}&rdquo;
              </blockquote>

            </div>
          </RevealSection>

          {/* ── Links ── */}
          <RevealSection>
            <div style={{ borderTop: "1px solid rgba(var(--fg-rgb),0.07)", paddingTop: "5rem", paddingBottom: "8rem" }}>

              <p style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.7rem",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "var(--color-ink-meta)",
                marginBottom: "3.5rem",
              }}>
                {a.findTheWork}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 sm:gap-y-16 gap-x-12">

                <div>
                  <p style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "var(--color-ink-meta)",
                    marginBottom: "1.25rem",
                  }}>
                    {a.listen}
                  </p>
                  <div className="space-y-4">
                    <a
                      href="https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp"
                      target="_blank" rel="noopener noreferrer"
                      className="block hover:text-[#1DB954] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      Spotify
                    </a>
                    <a
                      href="https://tidal.com/artist/47687355"
                      target="_blank" rel="noopener noreferrer"
                      className="block hover:text-[#00FFFF] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      Tidal
                    </a>
                  </div>
                </div>

                <div>
                  <p style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "var(--color-ink-meta)",
                    marginBottom: "1.25rem",
                  }}>
                    {a.follow}
                  </p>
                  <div className="space-y-4">
                    <a
                      href="https://www.instagram.com/eriksjoholmofficial"
                      target="_blank" rel="noopener noreferrer"
                      className="block hover:text-[color:var(--color-ink-primary)] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      Instagram
                    </a>
                    <a
                      href="https://facebook.com/eriksjoholmffofficial/"
                      target="_blank" rel="noopener noreferrer"
                      className="block hover:text-[#1877F2] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      Facebook
                    </a>
                    <a
                      href="https://www.youtube.com/eriksjoholmofficial"
                      target="_blank" rel="noopener noreferrer"
                      className="block hover:text-[#FF0000] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      YouTube
                    </a>
                    <a
                      href="https://www.linkedin.com/in/eriksjoholmofficial1717/"
                      target="_blank" rel="noopener noreferrer"
                      className="block hover:text-[#0A66C2] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      LinkedIn
                    </a>
                    <Link
                      href="/notes"
                      className="block hover:text-[color:var(--accent-ink)] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      Notes
                    </Link>
                  </div>
                </div>

                <div>
                  <p style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "var(--color-ink-meta)",
                    marginBottom: "1.25rem",
                  }}>
                    {a.contact}
                  </p>
                  <a
                    href="mailto:erik@eriksjoholm.com"
                    className="block hover:text-[color:var(--accent-ink)] transition-colors duration-200"
                    style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                  >
                    erik@eriksjoholm.com
                  </a>
                </div>

                <div>
                  <p style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: "var(--color-ink-meta)",
                    marginBottom: "1.25rem",
                  }}>
                    {a.explore}
                  </p>
                  <div className="space-y-4">
                    <Link
                      href="/songs"
                      className="block hover:text-[color:var(--color-ink-primary)] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      {t.nav.songs}
                    </Link>
                    <Link
                      href="https://sync.eriksjoholm.com"
                      className="block hover:text-[color:var(--color-ink-primary)] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.25rem 0" }}
                    >
                      {a.syncLicensing}
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </RevealSection>

          <NextPage current="about" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
