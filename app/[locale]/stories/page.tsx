import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import BackNav from '@/components/BackNav';
import KeepInTouch from '@/components/KeepInTouch';
import ShowWindow from '@/components/ShowWindow';
import { FEATURED_QUOTE } from '@/components/Reviews';
import { SHOW_PAGE_SLUGS } from '@/data/shows';
import { getDictionary, hasLocale } from '@/lib/dictionaries';

export const metadata: Metadata = {
  title: 'Stories — Erik Sjøholm',
  description: 'Storytelling concerts and shows by Erik Sjøholm.',
  alternates: { canonical: 'https://eriksjoholm.com/stories' },
  openGraph: {
    title: 'Stories — Erik Sjøholm',
    description: 'Storytelling concerts and shows by Erik Sjøholm.',
    url: 'https://eriksjoholm.com/stories',
    images: [{ url: '/images/portrait.jpg', width: 800, height: 800, alt: 'Erik Sjøholm' }],
    type: 'website',
  },
};

const META_LINK: React.CSSProperties = {
  fontFamily:    'var(--font-inter)',
  fontSize:      '0.7rem',
  fontWeight:    500,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color:         'var(--color-ink-meta)',
  textDecoration: 'none',
  borderBottom:  '1px solid rgba(var(--meta-rgb),0.35)',
  paddingBottom: '2px',
};

export default async function StoriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const b = t.book;

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)' }}>
      {/* Top photo band (light theme; a faint ghost in dark) */}
      <link rel="preload" as="image" href="/images/banners/works.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(/images/banners/works.jpg)",
          backgroundSize: "cover", backgroundPosition: "50% 50%",
          opacity: 'calc(0.06 * var(--ghost-k))',
          filter: 'var(--ghost-filter)',
          mixBlendMode: 'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }} />
      </div>
      <div className="relative" style={{ zIndex: 1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>
          <header style={{ paddingTop: '5.5rem', paddingBottom: '3rem' }}>
            <BackNav />
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{ fontSize: 'clamp(3rem, 9vw, 6rem)', color: 'var(--color-ink-primary)', letterSpacing: '0.02em', lineHeight: 0.95, marginBottom: '2rem' }}
            >
              {t.nav.stories}
            </h1>
            <span className="block" style={{ width: '2rem', height: '1px', background: '#C8922A', marginBottom: '2rem' }} />
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <Link href="/notes" className="hover:text-[color:var(--accent-ink)] transition-colors duration-200" style={META_LINK}>
                {t.home.portal.titles.stories}
              </Link>
            </div>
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

          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '9rem' }}>
            <KeepInTouch variant="works" locale={locale} />
          </div>
          <NextPage current="stories" locale={locale} nav={t.nav} />
        </div>
      </div>
    </main>
  );
}
