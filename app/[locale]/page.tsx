import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import SongConcierge from "@/components/SongConcierge";
import HeroLanguages from "@/components/HeroLanguages";
import HeroWriting from "@/components/HeroWriting";
import HomePortal from "@/components/HomePortal";
import ToldAndSung from "@/components/ToldAndSung";
import { getLatestRelease } from "@/lib/latest-release";
import RevealSection from "@/components/RevealSection";
import BeehiivForm from "@/components/BeehiivForm";
import { getNotes } from "@/lib/notes";
import { getDictionary, hasLocale } from "@/lib/dictionaries";

export const metadata: Metadata = {
  title: "Erik Sjöholm",
  description:
    "Singer-songwriter and storyteller from Ostrobothnia, Finland, based in Luzern, Switzerland. Songs built from real moments, lived quietly and felt deeply.",
  alternates: { canonical: "https://eriksjoholm.com" },
  openGraph: {
    title: "Erik Sjøholm",
    description:
      "Singer-songwriter and storyteller from Finland, based in Luzern, Switzerland.",
    url: "https://eriksjoholm.com",
    images: [{ url: "/images/portrait.jpg", width: 800, height: 800, alt: "Erik Sjøholm" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erik Sjøholm",
    description:
      "Singer-songwriter and storyteller from Finland, based in Luzern, Switzerland.",
    images: ["/images/portrait.jpg"],
  },
};

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const notes = await getNotes();

  return (
    <>
    {/* Preload first slideshow image — avoids LCP delay from CSS background discovery */}
    <link rel="preload" as="image" href="/images/bg/bg-01.jpg" fetchPriority="high" />
    <main style={{ background: "transparent" }}>
      {/* ── Hero: Concierge ──────────────────────────────── */}
      <section
        className="hero-section relative flex flex-col items-center justify-center"
        style={{ minHeight: "100svh", zIndex: 2, position: "relative", padding: "4rem clamp(1.25rem, 5vw, 1.5rem)" }}
      >
        <div className="hero-paper" aria-hidden="true" />
        <div className="hero-copy">
          <p className="hero-kicker">Erik Sjöholm · storyteller &amp; songwriter</p>
          <HeroWriting />
          <div className="hero-doors">
            <a href="#told-and-sung" className="ts-btn ts-btn--solid">See the shows</a>
            <a href="#book" className="ts-btn hero-btn-ghost">Book a show</a>
          </div>
          <div style={{ marginTop: "2.5rem" }}>
            <HeroLanguages />
          </div>
        </div>
      </section>

      {/* Video band parked — see components/VideoBand.tsx to bring it back. */}

      {/* ── Told and sung: pieces, proof, booking (from the 2026-12-02 mock-up v4) ── */}
      <ToldAndSung
        listen={
          <section id="listen" aria-label="Listen" className="ts-section">
            <div className="ts-inner hero-panel" style={{ maxWidth: "46rem" }}>
              <SongConcierge
          preamble={t.concierge.preamble}
          heading={t.concierge.heading}
          timeSlots={t.concierge.timeSlots}
          timeReplace={t.concierge.timeReplace}
          placeholder={t.concierge.placeholder}
          latest={getLatestRelease()}
          playPreview={t.concierge.playPreview}
          closePreview={t.concierge.closePreview}
          dismiss={t.concierge.dismiss}
          noMatch={t.concierge.noMatch}
          chipLatest={t.concierge.chips.latest}
          chipMostPlayed={t.concierge.chips.mostPlayed}
          chipUnexpected={t.concierge.chips.unexpected}
        />
              <p style={{ textAlign: "center", marginTop: "2.2rem" }}>
                <Link href="/works" className="ts-btn">All songs and albums</Link>
              </p>
            </div>
          </section>
        }
      />

      {/* ── Section 3: the mailing list — its own full-height section ─────── */}
      <section
        id="mailing-list"
        aria-labelledby="mailing-list-heading"
        className="mail-section"
      >
        <div className="mail-bg" aria-hidden="true" />
        <div className="mail-scrim" aria-hidden="true" />
        <div className="mail-inner">
          <RevealSection>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.6rem" }}>
              <span className="block" style={{ width: "2rem", height: "1px", background: "#C8922A" }} />
              <p className="eyebrow-label" style={{ color: "var(--accent-ink)" }}>{t.home.newsletter.eyebrow}</p>
            </div>
            <h2
              id="mailing-list-heading"
              className="font-[family-name:var(--font-cormorant)] font-light"
              style={{
                fontSize:      "clamp(3rem, 8vw, 6rem)",
                lineHeight:    0.98,
                letterSpacing: "0.01em",
                color:         "var(--color-ink-primary)",
                marginBottom:  "1.6rem",
              }}
            >
              {t.home.newsletter.heading}
            </h2>
            <p className="body-copy" style={{ maxWidth: "40ch", marginBottom: "2.4rem", fontSize: "1.05rem" }}>
              {t.home.newsletter.body}
            </p>
            <div className="mail-form">
              <BeehiivForm
                subscribeLabel={t.form.subscribe}
                successMsg={t.form.success}
                errorMsg={t.form.error}
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer
        className="flex flex-col items-center justify-end gap-5 px-6 pb-10"
        style={{ zIndex: 2, position: "relative", minHeight: "7rem", background: "var(--page-solid)" }}
      >
        {/* Copyright */}
        <div className="flex items-center gap-8">
          <p style={{ fontSize: "0.5rem", letterSpacing: "0.15em", color: "var(--footer-ink)" }}>
            © {new Date().getFullYear()} Erik Sjøholm
          </p>
          <a
            href="https://www.instagram.com/eriksjoholmofficial"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "0.5rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--footer-ink)", padding: "0.5rem 0", display: "block" }}
            className="hover:text-[var(--accent-ink)] transition-colors duration-200"
          >
            @eriksjoholmofficial
          </a>
        </div>
      </footer>
    </main>
    </>
  );
}
