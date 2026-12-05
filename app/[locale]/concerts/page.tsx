import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import ConcertCards from '@/components/ConcertCards';
import { CONCERTS_LABEL, CONCERTS_SUBTITLE, CONCERTS_DESCRIPTION, CONCERT_FORMATS } from '@/data/concertFormats';
import { getDictionary, hasLocale } from '@/lib/dictionaries';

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
   Top: four poster cards (components/ConcertCards.tsx) that link to the booking preselect.
   Below: each format's description plus all of its photos, shown whole (never cropped). Button wording is existing copy (live.getInTouch). */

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
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)' }}>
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
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* ── Hero ── */}
          <div style={{ maxWidth: '720px', paddingTop: '5.5rem', paddingBottom: '1rem' }}>
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{
                fontSize:      'clamp(3rem, 9vw, 6rem)',
                color:         'var(--color-ink-primary)',
                letterSpacing: '0.02em',
                lineHeight:    0.95,
              }}
            >
              {CONCERTS_LABEL}
            </h1>
            <p className="hero-sub">{CONCERTS_SUBTITLE}</p>
          </div>

          {/* ── Format poster cards: each links to the booking preselect (#book-concert-<format>) ── */}
          <div style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
            <ConcertCards locale={locale} />
          </div>

          {/* ── Formats: description + all photos, shown whole ── */}
          <div style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
            <ul>
              {CONCERT_FORMATS.map((f, i, arr) => (
                <li key={f.id} style={{ borderBottom: i === arr.length - 1 ? 'none' : '1px solid rgba(var(--fg-rgb),0.07)', padding: '2.5rem 0' }}>
                  <h2
                    className="font-[family-name:var(--font-cormorant)] font-light"
                    style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', color: 'var(--color-ink-primary)', lineHeight: 1.1 }}
                  >
                    {f.name}
                  </h2>
                  {f.description && (
                    <p style={{ fontFamily: 'var(--font-inter)', fontSize: '1rem', color: 'var(--color-ink-body)', lineHeight: 1.9, maxWidth: '50ch', marginTop: '0.9rem' }}>
                      {f.description}
                    </p>
                  )}
                  {f.photos.length > 0 && (
                    /* Photos whole: natural aspect ratio, portraits capped at 80vh, three per row (inline styles on purpose) */
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '1.75rem' }}>
                      {f.photos.map((p) => (
                        <div key={p.src} style={{ flex: '0 0 calc((100% - 2rem) / 3)', minWidth: 0, display: 'flex', justifyContent: 'center' }}>
                          <Image
                            src={p.src}
                            alt={p.alt}
                            width={p.w}
                            height={p.h}
                            sizes="(min-width: 1240px) 400px, 33vw"
                            style={{ width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '80vh', borderRadius: '3px', filter: 'none' }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Book: existing wording, links to the Contact page ── */}
          <div style={{ maxWidth: '720px', borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '5rem' }}>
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

          <div style={{ maxWidth: '720px' }}>
            <NextPage current="concerts" locale={locale} nav={t.nav} />
          </div>
        </div>
      </div>
    </main>
  );
}
