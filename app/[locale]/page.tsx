import Image from "next/image";
import type { Metadata } from "next";
import { homeMeta } from '@/lib/page-meta';
import { notFound } from "next/navigation";
import SongsStories from "@/components/SongsStories";
import HeroName from "@/components/HeroName";
import HomePortal from "@/components/HomePortal";
import ToldAndSung from "@/components/ToldAndSung";
import NoteCard from "@/components/NoteCard";
import { DEFAULT_LOCALE } from "@/lib/locales";
import { type AccEntry, type AccGroup } from "@/components/AlbumAccordion";
import { buildLibrary, groupEntries } from "@/lib/library";
import { getLatestRelease } from "@/lib/latest-release";
import ScrollReveal from "@/components/ScrollReveal";
import { getNotes } from "@/lib/notes";
import { getProducts } from "@/lib/fourthwall";
import { getDictionary, hasLocale } from "@/lib/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return homeMeta(locale);
}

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
  // 2026-12-10: the Shop card in the Information tab shows the merch itself (the first two products), not a portrait
  let shopImgs: string[] = [];
  try { shopImgs = (await getProducts()).filter((p) => p.state.type === "AVAILABLE").map((p) => p.images?.[0]?.url).filter(Boolean).slice(0, 2) as string[]; } catch { /* shop offline: the card falls back to the banner photo */ }
  const notes = await getNotes(locale);

  // Released covers for the accordion: same data and grouping as /works, released albums, EPs and singles with a cover.
  const released = buildLibrary(notes, {
    concertTitle: t.home.portal.titles.concert, concertMeta: t.library.concertMeta,
    storiesTitle: t.home.portal.titles.stories, storiesMeta: t.library.storiesMeta, locale,
  }).filter((e) => e.cover && !e.ongoing && !e.upcoming && (e.kind === "album" || e.kind === "ep" || e.kind === "single"));
  const toAcc = (e: (typeof released)[number]): AccEntry => ({ id: e.id, title: e.title, meta: e.meta, cover: e.cover!, href: e.href, spotifyUrl: e.spotifyUrl, tidalUrl: e.tidalUrl, audioUrl: e.audioUrl, kind: e.kind === "ep" ? "EP" : e.kind === "album" ? "Album" : "Single" });
  const accGroups: AccGroup[] = groupEntries(released).map((g) => ({
    key: g.key, label: g.year ? String(g.year) : t.library.undated, entries: g.entries.map(toAcc),
  }));
  const flat = accGroups.flatMap((g) => g.entries);

  return (
    <>
    {/* Preload first slideshow image — avoids LCP delay from CSS background discovery */}
    <link rel="preload" as="image" href="/images/bg/hero-m18p-first.jpg" media="(max-aspect-ratio: 65/100)" fetchPriority="high" />
    <link rel="preload" as="image" href="/images/bg/hero-m18t-first.jpg" media="(min-aspect-ratio: 66/100) and (max-aspect-ratio: 129/100)" fetchPriority="high" />
    <main style={{ background: "transparent" }}>
      {/* ── Hero: Concierge ──────────────────────────────── */}
      <section
        className="hero-section relative flex flex-col items-center justify-center"
        style={{ minHeight: "100svh", zIndex: 2, position: "relative", padding: "4rem clamp(1.25rem, 5vw, 1.5rem)" }}
      >
        <div className="hero-copy-pos">
          <div className="hero-copy hero-copy--center">
            <HeroName />
            {/* 2026-12-07: tagline no longer shown in the hero, kept for screen readers/SEO */}
            <p className="hw-sr">{t.ui.tagline}</p>
          </div>
        </div>
      </section>

      {/* Video band parked — see components/VideoBand.tsx to bring it back. */}

      {/* ── Told and sung: pieces, proof, booking (from the 2026-12-02 mock-up v4) ── */}
      <ToldAndSung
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
              allLabel: t.book.showsAll, lessLabel: t.book.showsLess,
            }}
            labels={{
              tabNews: t.nav.notes,
              infoItems: [
                { label: "Bio",   sub: t.ui.subs.about,   href: "/about",   img: "/images/contact/about-erik-tasf-canon.jpg", color: true },
                { label: t.nav.live,    sub: t.ui.subs.live,    href: "/live",    img: "/images/contact/info-tour-canon.jpg", color: true },
                { label: t.nav.contact, sub: t.ui.subs.contact, href: "/contact", img: "/images/contact/info-contact-canon.jpg", color: true },
                { label: t.nav.notes,   sub: t.ui.subs.notes,   href: "/notes",   img: "/images/contact/note-matched4.webp", color: true, soft: true },
                { label: t.nav.shop,    sub: t.ui.subs.shop,    href: "/shop",    img: shopImgs[0] ?? "/images/banners/shop.jpg", img2: shopImgs[1], color: true, soft: true },
              ].map((i) => ({ ...i, href: locale === DEFAULT_LOCALE ? i.href : `/${locale}${i.href}` })),
              tabSongs: t.concierge.tabSongs, tabInfo: t.concierge.tabInfo, tabStories: t.concierge.tabStories, tabConcerts: t.concierge.tabMoments, concertsHref: locale === DEFAULT_LOCALE ? "/concerts" : `/${locale}/concerts`, contactHref: locale === DEFAULT_LOCALE ? "/contact" : `/${locale}/contact`, tabsLabel: t.concierge.tabsLabel, locale,
              storyPrompt: t.concierge.storyPrompt, storyChips: t.concierge.storyChips,
              storyNoMatch: t.concierge.storyNoMatch, storyShowAll: t.concierge.storyShowAll,
            }}
          />
        }
      />


      {/* News is the fourth tab next to Storytelling (2026-12-07). A separate News block above the footer was tried and removed: it repeated the tab. */}

      {/* The hovering paraglider video above the mailing list was removed 2026-12-06 (components/GliderVideo.tsx, GliderReveal.tsx and the assets stay on disk). */}

      {/* The booking form moved to its own page, /book (2026-12-07); nothing sits between the song wall and the footer. */}

      {/* The mailing list ("Stay in touch") moved to the Contact page, 2026-12-07 (#mailing-list lives there). */}

      {/* ── Footer ───────────────────────────────────────── */}
      <footer
        className="home-footer flex flex-col items-center justify-end gap-5 px-6 pb-3"
        style={{ zIndex: 2, position: "relative", minHeight: "10rem" }}
      >
        {/* Copyright */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-0">
          <p style={{ fontSize: "0.75rem", letterSpacing: "0.12em", color: "var(--footer-ink)" }}>
            © {new Date().getFullYear()} Erik Sjøholm
          </p>
          <nav aria-label="Social media" className="flex items-center gap-6" style={{ color: "var(--footer-ink)" }}>
            {[
              { label: "YouTube", href: "https://www.youtube.com/eriksjoholmofficial", d: "M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.76 2 12 2 12s0 3.24.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.4-4.8ZM10 15V9l5.2 3L10 15Z" },
              { label: "Instagram", href: "https://www.instagram.com/eriksjoholmofficial", d: "M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2ZM17.1 6.1a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2ZM12 3c2.44 0 2.75.01 3.7.05 3.27.15 4.8 1.7 4.95 4.95.04.96.05 1.27.05 3.7s-.01 2.75-.05 3.7c-.15 3.25-1.67 4.8-4.95 4.95-.96.04-1.26.05-3.7.05s-2.75-.01-3.7-.05c-3.28-.15-4.8-1.7-4.95-4.95C3.01 14.75 3 14.44 3 12s.01-2.75.05-3.7C3.2 5.05 4.72 3.5 8 3.35 8.95 3.01 9.56 3 12 3Z" },
              { label: "Facebook", href: "https://facebook.com/eriksjoholmffofficial/", d: "M13.5 21v-7.5h2.5l.5-3h-3V8.7c0-.9.3-1.5 1.6-1.5h1.5V4.5c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.1H8v3h2.5V21h3Z" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}
                 className="hover:text-[var(--accent-ink)] transition-colors duration-200" style={{ display: "block", padding: "0.6rem" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
              </a>
            ))}
          </nav>
        </div>
      </footer>
      <ScrollReveal />
    </main>
    </>
  );
}
