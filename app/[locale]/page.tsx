import GliderReveal from "@/components/GliderReveal";
import GliderVideo from "@/components/GliderVideo";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SongsStories from "@/components/SongsStories";
import HeroLanguages from "@/components/HeroLanguages";
import HeroName from "@/components/HeroName";
import HomePortal from "@/components/HomePortal";
import ToldAndSung from "@/components/ToldAndSung";
import HomeIntro from "@/components/HomeIntro";
import { HOME_INTRO_VARIANT, HOME_INTRO_PLACEMENT } from "@/lib/home-intro";
import { DEFAULT_LOCALE } from "@/lib/locales";
import { FEATURED_QUOTE } from "@/components/Reviews";
import { type AccEntry, type AccGroup } from "@/components/AlbumAccordion";
import { buildLibrary, groupEntries } from "@/lib/library";
import { getLatestRelease } from "@/lib/latest-release";
import ScrollReveal from "@/components/ScrollReveal";
import BeehiivForm from "@/components/BeehiivForm";
import { getNotes } from "@/lib/notes";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { CONCERTS_LABEL } from "@/data/concertFormats";

export const metadata: Metadata = {
  title: "ERIK SJØHOLM",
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

// Photo above the mailing list. Swap by changing this one constant: paragliders-clouds-cutout-pair.webp (two paragliders on transparent, current). Previous versions are in the revert comment in the JSX below.
const CONTACT_PHOTO = { src: "/images/contact/paragliders-clouds-cutout-pair.webp", alt: "Two paragliders in the sky", width: 508, height: 820 };

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const notes = await getNotes();

  // Released covers for the accordion: same data and grouping as /works, released albums, EPs and singles with a cover.
  const released = buildLibrary(notes, {
    concertTitle: t.home.portal.titles.concert, concertMeta: t.library.concertMeta,
    storiesTitle: t.home.portal.titles.stories, storiesMeta: t.library.storiesMeta,
  }).filter((e) => e.cover && !e.ongoing && !e.upcoming && (e.kind === "album" || e.kind === "ep" || e.kind === "single"));
  const toAcc = (e: (typeof released)[number]): AccEntry => ({ id: e.id, title: e.title, meta: e.meta, cover: e.cover!, href: e.href });
  const accGroups: AccGroup[] = groupEntries(released).map((g) => ({
    key: g.key, label: g.year ? String(g.year) : t.library.undated, entries: g.entries.map(toAcc),
  }));
  const flat = accGroups.flatMap((g) => g.entries);

  return (
    <>
    {/* Preload first slideshow image — avoids LCP delay from CSS background discovery */}
    <link rel="preload" as="image" href="/images/bg/hero-wide.jpg" fetchPriority="high" />
    <main style={{ background: "transparent" }}>
      {/* ── Hero: Concierge ──────────────────────────────── */}
      <section
        className="hero-section relative flex flex-col items-center justify-center"
        style={{ minHeight: "100svh", zIndex: 2, position: "relative", padding: "4rem clamp(1.25rem, 5vw, 1.5rem)" }}
      >
        <div className="hero-copy-pos">
          <div className="hero-copy hero-copy--center">
            <HeroName />
            <p className="hero-kicker hero-tagline">Storyteller &amp; songwriter</p>
            <HeroLanguages />
          </div>
        </div>
      </section>

      {/* Video band parked — see components/VideoBand.tsx to bring it back. */}

      {/* ── Told and sung: pieces, proof, booking (from the 2026-12-02 mock-up v4) ── */}
      <ToldAndSung
        introPlacement={HOME_INTRO_PLACEMENT}
        carouselIntro={{ lines: t.homeIntro.story, links: t.homeIntro.links, href: locale === DEFAULT_LOCALE ? "/about" : `/${locale}/about`, hrefConcerts: locale === DEFAULT_LOCALE ? "/stories" : `/${locale}/stories`, hrefContact: locale === DEFAULT_LOCALE ? "/contact" : `/${locale}/contact`, slide: t.homeIntro.slide, cover: t.homeIntro.cover, coverMore: (t.homeIntro as { coverMore?: string }).coverMore }}
        intro={<HomeIntro text={t.homeIntro[HOME_INTRO_VARIANT]} readMore={t.homeIntro.readMore} href={locale === DEFAULT_LOCALE ? "/about" : `/${locale}/about`} />}
        listen={
          <SongsStories
            concierge={{
              preamble: t.concierge.preamble,
              title: t.concierge.title, subtitle: t.concierge.subtitle,
              heading: t.concierge.heading,
              timeSlots: t.concierge.timeSlots,
              timeReplace: t.concierge.timeReplace,
              latest: getLatestRelease(),
              playPreview: t.concierge.playPreview,
              closePreview: t.concierge.closePreview,
              dismiss: t.concierge.dismiss,
              noMatch: t.concierge.noMatch,
              chipLatest: t.concierge.chips.latest,
              chipMostPlayed: t.concierge.chips.mostPlayed,
              chipUnexpected: t.concierge.chips.unexpected,
              chipSad: t.concierge.chips.sad,
              chipHappy: t.concierge.chips.happy,
            }}
            acc={{ label: t.releasedMusic.toggle, allLabel: t.releasedMusic.all, closeLabel: t.releasedMusic.close, groups: accGroups }}
            shows={{
              texts: { glenn: t.book.glennText, fox: t.book.foxText, myths: t.book.mythsText, donkey: t.book.donkeyText, whistler: t.book.whistlerText, onlyyou: t.book.onlyYouText, freedombird: t.book.freedombirdText, luck: t.book.luckText },
              quote: FEATURED_QUOTE, allLabel: t.book.showsAll, lessLabel: t.book.showsLess,
            }}
            labels={{
              tabSongs: t.concierge.tabSongs, tabStories: t.concierge.tabStories, tabConcerts: CONCERTS_LABEL, concertsHref: locale === DEFAULT_LOCALE ? "/concerts" : `/${locale}/concerts`, tabsLabel: t.concierge.tabsLabel,
              storyPrompt: t.concierge.storyPrompt, storyChips: t.concierge.storyChips,
              storyNoMatch: t.concierge.storyNoMatch, storyShowAll: t.concierge.storyShowAll,
            }}
          />
        }
        book={t.book}
      />


      {/* Contact photo: sits directly above the closing mailing-list block */}
      <div className="contact-photo contact-photo--duo">
        {/* Swap back: clapping = <Image src="/images/contact/erik-clapping.webp" alt="Erik Sjøholm smiling and clapping, holding a classical guitar" width={1600} height={1289} sizes="(min-width: 1000px) 960px, 100vw" loading="lazy" unoptimized /> (class contact-photo only); snow = <Image src="/images/contact/snow-figure-blend.webp" alt="A lone hiker on a snow field" width={2000} height={1464} sizes="(min-width: 1000px) 960px, 100vw" loading="lazy" /> (class contact-photo--snow); haze paraglider = <Image src="/images/contact/paraglider-sky-blend.webp" alt="A paraglider above the mountains" width={2000} height={1493} sizes="(min-width: 1000px) 960px, 100vw" loading="lazy" /> (class contact-photo--sky). Their CSS is still in globals.css. Single paraglider (transparent) = <Image src="/images/contact/paraglider-cut-web.webp" alt="A paraglider above the mountains" width={1100} height={1189} sizes="(min-width: 640px) 560px, 90vw" loading="lazy" unoptimized /> (class contact-photo--cut). Pair cut-out (transparent) = <Image src="/images/contact/paragliders-pair-web.webp" alt="Two paragliders above the mountains" width={1100} height={724} sizes="(min-width: 700px) 640px, 90vw" loading="lazy" unoptimized /> (class contact-photo--pair). Clouds photo with faded mask (previous version, commit 9b2791a) = <Image src="/images/contact/paragliders-clouds-two.jpg" alt="Paragliders in the clouds" width={1000} height={1500} sizes="(min-width: 640px) 373px, 90vw" loading="lazy" /> (class contact-photo--photo; five-paraglider variant: paragliders-clouds-five.jpg). Class for the current cut-out pair: contact-photo--duo. */}
        <GliderReveal><GliderVideo /></GliderReveal>
      </div>

      {/* ── Section 3: the mailing list — its own full-height section ─────── */}
      <section
        id="mailing-list"
        aria-labelledby="mailing-list-heading"
        className="mail-section"
      >
        <div className="mail-bg" aria-hidden="true" />
        <div className="mail-scrim" aria-hidden="true" />
        <div className="mail-inner">
          <div>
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
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer
        className="home-footer flex flex-col items-center justify-end gap-5 px-6 pb-10"
        style={{ zIndex: 2, position: "relative", minHeight: "7rem" }}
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
      <ScrollReveal />
    </main>
    </>
  );
}
