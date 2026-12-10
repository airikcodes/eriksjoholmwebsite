import type { Metadata } from "next";
import { pageMeta } from '@/lib/page-meta';
import { notFound } from "next/navigation";
import NextPage from '@/components/NextPage';
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { PROSE_BOX } from '@/lib/layout';
import PageBanner from '@/components/PageBanner';
import BookingConversation from '@/components/BookingConversation';
import CustomSongPlayer from '@/components/CustomSongPlayer';
import { featuredCustomSongs, CUSTOM_SONGS_PLAYLIST_URL } from '@/data/customSongs';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'contact', { canonical: 'https://eriksjoholm.com/contact', twitter: true });
}

const social = [
  { label: "Instagram", href: "https://www.instagram.com/eriksjoholmofficial",        hover: "hover:text-[color:var(--color-ink-primary)]" },
  { label: "Facebook",  href: "https://facebook.com/eriksjoholmffofficial/",           hover: "hover:text-[#1877F2]" },
  { label: "YouTube",   href: "https://www.youtube.com/eriksjoholmofficial",           hover: "hover:text-[#FF0000]" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/eriksjoholmofficial1717/",  hover: "hover:text-[#0A66C2]" },
  { label: "Spotify",   href: "https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp", hover: "hover:text-[#1DB954]" },
  { label: "Tidal",     href: "https://tidal.com/artist/47687355",                    hover: "hover:text-[#00FFFF]" },
];

export default async function Contact({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const c = t.contact;

  return (
    <main className="min-h-screen jx" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)", ['--banner-h' as string]: '0px' } as React.CSSProperties}>


      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>

          {/* ── Hero ── */}
          <PageBanner image="/images/banners/contact.jpg" position="64% 50%" /* 2026-12-09 QA: on the 4:5 phone crop his face sat at the right edge; this keeps him inside the frame */ title={t.nav.contact} sub={<>{c.introPlan} <a href="mailto:erik@eriksjoholm.com" style={{ textDecoration: 'underline', textUnderlineOffset: '3px', whiteSpace: 'nowrap' }}>erik@eriksjoholm.com</a>.</>} />

          {/* ── Request: "Let's plan your event" (moved here from the landing page, 2026-12-07; #book, #live-performance, #custom-song, #book-concert-<format> land here) ── */}
          <div className="ts-wrap contact-book">
            <style>{`.contact-book .ts-book { padding-top: 1.5rem !important; padding-bottom: 4rem !important; } .contact-book .bkc { padding-top: 1.5rem !important; } .contact-book .ts-book { background: transparent; padding-left: 0; padding-right: 0; text-align: left; } .contact-book .ts-inner, .contact-book .ts-book-inner { max-width: none !important; margin-left: 0 !important; margin-right: 0 !important; padding-left: 0 !important; padding-right: 0 !important; } .contact-book .concierge-heading { color: var(--color-ink-primary); text-shadow: none; } .contact-book .concierge-input { background: #fff; color: #1C1A17; border-color: rgba(110,83,22,0.35); } .contact-book .concierge-input:focus { background: #fff; border-color: #6E5316; } .contact-book .concierge-input::placeholder { color: rgba(28,26,23,0.55); }`}</style>
            <section id="book" aria-labelledby="shows-heading" className="ts-section ts-book">
              <div className="ts-inner ts-book-inner">
                <BookingConversation c={t.book} heading={t.ui.booking.landingHeading} extras={{
                  song: (
                    <div>
                      <CustomSongPlayer songs={featuredCustomSongs} playlistUrl={CUSTOM_SONGS_PLAYLIST_URL} moreLabel={t.ui.songs.moreExamples} heading={t.ui.songs.customHeading} intro={t.ui.songs.customIntro} steps={t.ui.songs.customSteps} examplesLabel={t.ui.songs.customExamples} />
                      <span id="custom-song" aria-hidden="true" />
                    </div>
                  ),
                  sync: (
                    <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                      <a href="https://sync.eriksjoholm.com" style={{ fontFamily: "var(--font-inter)", fontSize: "0.85rem", color: "#111", textDecoration: "underline", textUnderlineOffset: "3px" }}>{t.songs.sync.cta}</a>
                      <a href="https://eriksjoholmofficial.disco.ac/cat/1272966979" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-inter)", fontSize: "0.85rem", color: "#111", textDecoration: "underline", textUnderlineOffset: "3px" }}>{t.sync.openOnDisco}</a>
                      <span id="sync-license" aria-hidden="true" />
                    </div>
                  ),
                }} />
              </div>
            </section>
          </div>

          {/* The mailing list ("Stay in touch") now lives on the News page (/notes#mailing-list), 2026-12-07. */}

          {/* ── For professionals + Elsewhere: one quiet line each ── */}
          <div style={{ borderTop: "1px solid rgba(var(--fg-rgb),0.07)", paddingTop: "2.5rem", paddingBottom: "9rem", display: "grid", gap: "1rem" }}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6">
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "var(--color-ink-meta)", margin: 0, minWidth: "11rem" }}>{c.forProfessionals}</p>
              <a href="https://portfolio.eriksjoholm.com" target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--color-ink-primary)] transition-colors duration-200" style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.5rem 0", display: "inline-block" }}>{c.portfolioLink}</a>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6">
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "var(--color-ink-meta)", margin: 0, minWidth: "11rem" }}>{c.elsewhere}</p>
              <div className="flex flex-wrap gap-x-6">
                {social.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--color-ink-primary)] transition-colors duration-200" style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.5rem 0", display: "inline-block" }}>{label}</a>
                ))}
              </div>
            </div>
          </div>

          <NextPage current="contact" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
