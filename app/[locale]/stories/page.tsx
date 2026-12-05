import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import KeepInTouch from '@/components/KeepInTouch';
import RevealSection from '@/components/RevealSection';
import { DEFAULT_LOCALE } from '@/lib/locales';
import ShowWindow from '@/components/ShowWindow';
import { FEATURED_QUOTE } from '@/components/Reviews';
import { SHOW_PAGE_SLUGS } from '@/data/shows';
import { getDictionary, hasLocale } from '@/lib/dictionaries';

export const metadata: Metadata = {
  title: 'Storytelling — Erik Sjøholm',
  description: 'Storytelling concerts and shows by Erik Sjøholm.',
  alternates: { canonical: 'https://eriksjoholm.com/stories' },
  openGraph: {
    title: 'Storytelling — Erik Sjøholm',
    description: 'Storytelling concerts and shows by Erik Sjøholm.',
    url: 'https://eriksjoholm.com/stories',
    images: [{ url: '/images/portrait.jpg', width: 800, height: 800, alt: 'Erik Sjøholm' }],
    type: 'website',
  },
};

export default async function StoriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const b = t.book;
  const cs = t.live.concertSeries;
  const notesHref = locale === DEFAULT_LOCALE ? '/notes' : `/${locale}/notes`;
  const NOTES_LINK_TEXT = 'Notes subscribers';   /* the words inside cs.desc2 that link to the Notes page */
  const [desc2Before, desc2After] = cs.desc2.split(NOTES_LINK_TEXT);

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: 'clamp(20rem, 66.55vw, 100svh)' } as React.CSSProperties}>
      <link rel="preload" as="image" href="/images/stories/whistler/cover.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(/images/stories/whistler/cover.jpg)",
          backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "50% 50%", backgroundColor: "#1d1b17",   // two performers in the dunes, shown whole (not the solo guitar hero of Concerts)
          opacity: 'calc(0.06 * var(--ghost-k))',
          filter: 'var(--ghost-filter)',
          mixBlendMode: 'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }} />
      </div>
      <div className="relative" style={{ zIndex: 1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>
          <header style={{ paddingTop: '5.5rem', paddingBottom: '1rem' }}>
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{ fontSize: 'clamp(3rem, 9vw, 6rem)', color: 'var(--color-ink-primary)', letterSpacing: '0.02em', lineHeight: 0.95 }}
            >
              {t.nav.stories}
            </h1>
          </header>

          <div className="bk-shows">
            <ShowWindow
              texts={{ glenn: b.glennText, fox: b.foxText, myths: b.mythsText, donkey: b.donkeyText, whistler: b.whistlerText, onlyyou: b.onlyYouText, freedombird: b.freedombirdText, luck: b.luckText }}
              quote={FEATURED_QUOTE}
              allLabel={b.showsAll}
              lessLabel={b.showsLess}
              pickHref={`/${locale}#book`}
              showHrefs={Object.fromEntries(SHOW_PAGE_SLUGS.map((id) => [id, `/${locale}/stories/${id}`]))}
              startOpen
            />
          </div>

          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '5rem' }}>
            <KeepInTouch variant="works" locale={locale} />
          </div>

          {/* ── Concert concept: Songs of the Seasons (copy moved here from the Live page) ── */}
          <RevealSection>
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '5rem' }}>
              <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.7rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--color-ink-meta)', marginBottom: '1.25rem' }}>
                {cs.label}
              </p>
              <h2
                className="font-[family-name:var(--font-cormorant)] font-light"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-ink-primary)', lineHeight: 1.05, marginBottom: '2rem' }}
              >
                Songs of<br />the Seasons
              </h2>
              <p style={{ fontFamily: 'var(--font-inter)', fontSize: '1rem', color: 'var(--color-ink-body)', lineHeight: 1.9, maxWidth: '50ch', marginBottom: '2rem' }}>
                {cs.desc1}
              </p>
              <p style={{ fontFamily: 'var(--font-inter)', fontSize: '1rem', color: 'var(--color-ink-body)', lineHeight: 1.9, maxWidth: '50ch' }}>
                {desc2After === undefined ? cs.desc2 : (
                  <>
                    {desc2Before}
                    <Link href={notesHref} className="hover:text-[color:var(--accent-ink)] transition-colors duration-200" style={{ color: 'inherit', borderBottom: '1px solid rgba(var(--meta-rgb),0.4)', paddingBottom: '1px' }}>
                      {NOTES_LINK_TEXT}
                    </Link>
                    {desc2After}
                  </>
                )}
              </p>
            </div>
          </RevealSection>
          <NextPage current="stories" locale={locale} nav={t.nav} />
        </div>
      </div>
    </main>
  );
}
