import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import SongsPage from "@/components/SongsPage";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { getNotes } from "@/lib/notes";
import { buildLibrary, groupEntries } from "@/lib/library";
import Link from "next/link";
import NextPage from "@/components/NextPage";
import KeepInTouch from "@/components/KeepInTouch";
import CustomSongPlayer from "@/components/CustomSongPlayer";
import { featuredCustomSongs, CUSTOM_SONGS_PLAYLIST_URL } from "@/data/customSongs";

export const metadata: Metadata = {
  title: "Songs — Erik Sjøholm",
  description: "Albums, EPs and singles by Erik Sjøholm.",
  alternates: { canonical: "https://eriksjoholm.com/songs" },
  openGraph: {
    title: "Songs — Erik Sjøholm",
    description: "Albums, EPs and singles by Erik Sjøholm.",
    url: "https://eriksjoholm.com/songs",
    images: [{ url: "/images/portrait.jpg", width: 800, height: 800, alt: "Erik Sjøholm" }],
    type: "website",
  },
};

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ type?: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const { type } = await searchParams;
  if (type === "storytelling" || type === "stories") redirect(`/${locale}/stories`);   // old filter links: any other ?type= just shows the page
  const t = await getDictionary(locale);
  const lib = t.library;
  const notes = await getNotes();
  const all = buildLibrary(notes, {
    concertTitle: t.home.portal.titles.concert, concertMeta: lib.concertMeta,
    storiesTitle: t.home.portal.titles.stories, storiesMeta: lib.storiesMeta,
  }).filter((e) => e.kind === "album" || e.kind === "ep" || e.kind === "single");

  // newest first: upcoming group, then years newest -> oldest (same ordering as the live page)
  const ordered = groupEntries(all).flatMap((g) => g.entries);
  // Newest pair: the upcoming album and the latest single (ids from data/works.ts); falls back to the first two entries.
  const wanted = ["for-att-do-maste-vi-leva", "langs-med-vagen-album"];
  const picked = wanted.map((id) => ordered.find((e) => e.id === id)).filter(Boolean) as typeof ordered;
  const featuredIds = (picked.length === 2 ? picked : ordered.slice(0, 2)).map((e) => e.id);

  const AMBER = { border: "1px solid rgba(200,146,42,0.45)", color: "var(--accent-ink)", fontFamily: "var(--font-inter)", fontSize: "0.66rem", letterSpacing: "0.22em", textTransform: "uppercase" as const, padding: "0.8rem 1.6rem", textDecoration: "none", display: "inline-block" };
  const H = { fontSize: "clamp(1.8rem, 3vw, 2.4rem)", lineHeight: 1.08, letterSpacing: "0.01em", marginBottom: "1.25rem", color: "var(--color-ink-primary)" };
  const P = { fontFamily: "var(--font-inter)", fontSize: "0.95rem", color: "var(--color-ink-body)", lineHeight: 1.85, marginBottom: "2rem", maxWidth: "48ch" };
  const EY = { fontFamily: "var(--font-inter)", fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase" as const, color: "var(--color-ink-meta)", marginBottom: "1.1rem", fontWeight: 500 };
  const custom = (
    <div className="sv2-two">
      <div>
        <h2 className="font-[family-name:var(--font-cormorant)] font-light" style={H}>{t.songs.forYou.title}</h2>
        <p style={P}>{t.songs.forYou.desc}</p>
        <Link href={`/${locale}#custom-song`} style={AMBER}>{t.songs.forYou.cta}</Link>
      </div>
      <div><CustomSongPlayer songs={featuredCustomSongs} playlistUrl={CUSTOM_SONGS_PLAYLIST_URL} /></div>
    </div>
  );
  const license = (
    <div className="sv2-prose">
      <h2 className="font-[family-name:var(--font-cormorant)] font-light" style={H}>{t.songs.sync.title}</h2>
      <p style={P}>{t.songs.sync.desc}</p>
      <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
        <Link href="https://sync.eriksjoholm.com" style={AMBER}>{t.songs.sync.cta}</Link>
        <a className="sv2-link" href="https://eriksjoholmofficial.disco.ac/cat/1272966979" target="_blank" rel="noopener noreferrer">{t.sync.openOnDisco}</a>
      </div>
    </div>
  );
  const footer = (
    <>
      <div style={{ borderTop: "1px solid rgba(var(--fg-rgb),0.07)", marginTop: "5rem", paddingTop: "5rem", paddingBottom: "9rem" }}><KeepInTouch variant="works" locale={locale} /></div>
      <NextPage current="songs" locale={locale} nav={t.nav} />
    </>
  );

  return (
    <SongsPage
      entries={ordered}
      featuredIds={featuredIds}
      custom={custom}
      license={license}
      footer={footer}
      locale={locale}
      initial="listen"
      title={t.nav.songs}
      kindLabel={{ album: t.home.portal.kinds.album, ep: t.home.portal.kinds.ep, single: t.home.portal.kinds.songs }}
      soon={lib.comingSoon}
      albumsLabel={`${lib.filters.albums} \u00b7 ${lib.filters.eps}`}
      singlesLabel={lib.filters.singles}
      showAll={t.releasedMusic.all}
      showLess={t.releasedMusic.close}
      spotifyLabel={t.songs.fullCatalogueSpotify}
      tidalLabel={t.songs.fullCatalogueTidal}
      offers={{ listen: "Listen", custom: "Custom song", license: "License" }}
      // DRAFT for Erik: card subtitles are English only for now (see Claude outputs/translation_todo.md)
      offerSubs={{ listen: "Albums, EPs and singles", custom: "Written for one person", license: "Film, TV, ads and games" }}
      offerBodies={{ listen: "New single, albums, EPs and earlier singles.", custom: "Commission a song for a person, a moment or a story.", license: "Original songs for film, TV, ads and games." }}
      offerIntros={{ listen: "The newest release first, then albums, EPs and singles.", custom: "Hear what a personal song sounds like, then start a conversation.", license: "Original songs for film, TV, ads and games, in one simple agreement." }}
    />
  );
}
