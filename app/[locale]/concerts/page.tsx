import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import ConcertCards from '@/components/ConcertCards';
import { CONCERTS_LABEL, CONCERTS_SUBTITLE, CONCERTS_DESCRIPTION } from '@/data/concertFormats';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { HERO_BANNER_H } from '@/lib/layout';

export const metadata: Metadata = {
  title: `${CONCERTS_LABEL} — Erik Sjøholm`,
  description: CONCERTS_DESCRIPTION,
  alternates: { canonical: 'https://eriksjoholm.com/concerts' },
  openGraph: {
    title: `${CONCERTS_LABEL} — Erik Sjøholm`,
    description: CONCERTS_DESCRIPTION,
    url: 'https://eriksjoholm.com/concerts',
    images: [{ url: '/images/live/web/04-mezrab-band.jpg', width: 1600, height: 1066, alt: 'Erik Sjøholm on stage' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CONCERTS_LABEL} — Erik Sjøholm`,
    description: CONCERTS_DESCRIPTION,
    images: ['/images/live/web/04-mezrab-band.jpg'],
  },
};

/* The formats people can book. Names, descriptions and photos live in data/concertFormats.ts.
   Four poster cards (components/ConcertCards.tsx) open one detail panel (description, photo row, book button). Button wording is existing copy (live.getInTouch). */

export default async function ConcertsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const g = t.live.getInTouch;
  const contactHref = locale === 'en' ? '/contact' : `/${locale}/contact`;

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: HERO_BANNER_H } as React.CSSProperties}>
      {/* Fixed background */}
      <link rel="preload" as="image" href="/images/live/web/04-mezrab-band.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position:           'absolute', inset: 0,
          backgroundImage:    'url(/images/live/web/04-mezrab-band.jpg)',
          backgroundSize:     'cover',
          backgroundPosition: '50% 50%',
          opacity:            'calc(0.08 * var(--ghost-k))',
          filter:             'var(--ghost-filter)',
          mixBlendMode:       'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }} />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* ── Hero ── */}
          <div style={{ maxWidth: '720px', paddingTop: '5.5rem', paddingBottom: '1rem' }}>
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{ top: 'calc(min(var(--banner-h), 100svh) - var(--water-h) - 3.25rem)', 
                fontSize:      'clamp(3rem, 9vw, 6rem)',
                color:         'var(--color-ink-primary)',
                letterSpacing: '0.02em',
                lineHeight:    0.95,
              }}
            >
              {CONCERTS_LABEL}
            </h1>
            <p className="hero-sub" style={{ top: 'calc(min(var(--banner-h), 100svh) - var(--water-h) - 2.5rem)' }}>{CONCERTS_SUBTITLE}</p>
          </div>

          {/* ── Format poster cards: each opens one detail panel below the cards (components/ConcertCards.tsx) ── */}
          <div style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <ConcertCards locale={locale} />
          </div>

          {/* The set: said once, for all four formats */}
          <div style={{ paddingBottom: '3rem' }}>
            <h2 className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', color: 'var(--color-ink-primary)', lineHeight: 1.1 }}>The set</h2>
            <p style={{ fontFamily: 'var(--font-inter)', fontSize: '1rem', color: 'var(--color-ink-body)', lineHeight: 1.9, maxWidth: '50ch', marginTop: '0.9rem' }}>
              {/* DRAFT for Erik: wording */}
              The set is mostly my own songs, now and then with a classic by songwriters I look up to, like Paul Simon, Bob Dylan or Bruce Springsteen.
            </p>
          </div>

          {/* ── Book: existing wording, links to the Contact page ── */}
          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '5rem' }}>
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-ink-primary)', lineHeight: 1.05, marginBottom: '1.75rem' }}
            >
              {g.heading}
            </h2>
            <p style={{ fontFamily: 'var(--font-inter)', fontSize: '1rem', color: 'var(--color-ink-body)', lineHeight: 1.9, maxWidth: '48ch', marginBottom: '2rem' }}>
              {g.desc}
            </p>
            <Link
              href={contactHref}
              style={{
                display:       'inline-block',
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color:         'var(--accent-ink)',
                border:        '1px solid var(--accent-ink)',
                padding:       '0.95rem 2rem',
              }}
              className="hover:bg-[color:var(--accent-ink)] hover:text-[color:var(--page-solid)] transition-colors duration-200"
            >
              {g.contactPage}
            </Link>
          </div>

          <div>
            <NextPage current="concerts" locale={locale} nav={t.nav} />
          </div>
        </div>
      </div>
    </main>
  );
}
