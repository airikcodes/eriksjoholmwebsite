import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import ConcertList, { ConcertSet } from '@/components/ConcertList';
import ConcertConfigurator from '@/components/ConcertConfigurator';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { HERO_BANNER_H } from '@/lib/layout';
import HeroTitle from '@/components/HeroTitle';
import BannerVideo from '@/components/BannerVideo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'concerts', { canonical: 'https://eriksjoholm.com/concerts', twitter: true, image: { url: '/images/live/web/04-mezrab-band.jpg', width: 1600, height: 1066, alt: 'Erik Sjøholm on stage' } });
}

/* The formats people can book. Names, descriptions and photos live in data/concertFormats.ts.
   Opening paragraph, moment filter + Moments + Concerts (components/ConcertConfigurator.tsx, "The set" inside via ConcertSet), then the four lineups (components/ConcertList.tsx). Button wording of the contact block is existing copy (live.getInTouch). */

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
      <link rel="preload" as="image" href="/videos/concerts-banner-poster-v3.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position:           'absolute', inset: 0,
          backgroundImage:    'url(/videos/concerts-banner-poster-v3.jpg)',   // still = fallback / reduced motion
          backgroundSize:     'cover',
          backgroundPosition: '50% 50%',
          opacity:            'calc(0.08 * var(--ghost-k))',
          filter:             'var(--ghost-filter)',
          mixBlendMode:       'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }}>
          <BannerVideo src="/videos/concerts-banner-v3.mp4" poster="/videos/concerts-banner-poster-v3.jpg" position="50% 40%" />
        </div>
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* ── Hero ── */}
          <div style={{ maxWidth: '720px', paddingTop: 'clamp(0rem, 6svh, 5.5rem)', paddingBottom: '0.5rem' }}>
            <HeroTitle>{t.nav.concerts}</HeroTitle>
            <p className="hero-sub" style={{ top: 'calc(min(var(--banner-h), 100svh) - var(--water-h) - 2.5rem)' }}>{t.ui.concerts.subtitle}</p>
          </div>

          {/* ── Opening: a few songs for a room that is listening ── */}
          <div style={{ paddingTop: '2rem' }}>
            <p style={{ fontFamily: 'var(--font-inter)', fontSize: '1.05rem', color: 'var(--color-ink-body)', lineHeight: 1.9, maxWidth: '54ch' }}>{t.ui.concerts.intro}</p>
          </div>

          {/* ── Moment filter, Moments, Concerts (with "The set"), then the lineups ── */}
          <div style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
            <ConcertConfigurator locale={locale} ui={t.ui.concerts} afterConcerts={<ConcertSet ui={t.ui.concerts} />} />
          </div>
          <div>
            <ConcertList ui={t.ui.concerts} />
          </div>

          {/* ── Book: existing wording, links to the Contact page ── */}
          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '5rem' }}>
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: 'var(--color-ink-primary)', lineHeight: 1.05, marginBottom: '1.75rem' }}
            >
              {g.heading}
            </h2>
            <p style={{ fontFamily: 'var(--font-inter)', fontSize: '1rem', color: 'var(--color-ink-body)', lineHeight: 1.9, maxWidth: '48ch', marginBottom: '1rem' }}>
              {g.desc}
            </p>
            <p style={{ fontFamily: 'var(--font-inter)', fontSize: '1rem', color: 'var(--color-ink-body)', lineHeight: 1.9, maxWidth: '48ch', marginBottom: '2rem' }}>
              <Link href={contactHref} className="underline underline-offset-4">{t.ui.concerts.somethingElse}</Link>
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
