import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import NoteCard from '@/components/NoteCard';
import KeepInTouch from '@/components/KeepInTouch';
import { getNotes } from '@/lib/notes';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { PROSE_BOX, HERO_BANNER_H } from '@/lib/layout';

export const revalidate = false; // static — revalidated only on redeploy

export const metadata: Metadata = {
  title: 'Notes — Erik Sjøholm',
  description:
    'An artistic travelogue — stories behind songs, reflections from the road, poems, and recording notes. By Erik Sjøholm.',
  alternates: { canonical: 'https://eriksjoholm.com/notes' },
  openGraph: {
    title: 'Notes — Erik Sjøholm',
    description: 'An artistic travelogue — stories behind songs, reflections from the road, poems, and recording notes.',
    url: 'https://eriksjoholm.com/notes',
    images: [{ url: '/images/portrait.jpg', width: 800, height: 800, alt: 'Erik Sjøholm' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Notes — Erik Sjøholm',
    images: ['/images/portrait.jpg'],
  },
};

export default async function NotesIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const n = t.notes;

  const notes = await getNotes();

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: HERO_BANNER_H } as React.CSSProperties}>

      {/* Fixed background */}
      <link rel="preload" as="image" href="/images/banners/notes.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position:           'absolute', inset: 0,
          backgroundImage:    'url(/images/banners/notes.jpg)',
          backgroundSize:     'cover',
          backgroundPosition: "50% 50%",
          opacity:            'calc(0.06 * var(--ghost-k))',
          filter: 'var(--ghost-filter)',
          mixBlendMode: 'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }} />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>

          {/* ── Hero ── */}
          <div style={{ paddingTop: '5.5rem', paddingBottom: '1.5rem' }}>
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{ top: 'calc(min(var(--banner-h), 100svh) - var(--water-h) - 3.25rem)', 
                fontSize:     'clamp(2.8rem, 8vw, 5.5rem)',
                color:        'var(--color-ink-primary)',
                letterSpacing:'0.02em',
                lineHeight:   0.95,
                marginBottom: '1.75rem',
              }}
            >
              {n.title}
            </h1>
            <p className="hero-sub" style={{ top: 'calc(min(var(--banner-h), 100svh) - var(--water-h) - 2.5rem)', 
              fontFamily: 'var(--font-inter)',
              fontSize:   '1rem',
              color:      'var(--color-ink-body)',
              lineHeight: 1.85,
              maxWidth:   '44ch',
            }}>
              {n.description}
            </p>
          </div>

          {/* ── Note list ── */}
          <div>
            {notes.length === 0 ? (
              <p style={{
                fontFamily: 'var(--font-inter)',
                fontSize:   '1rem',
                color:      'var(--color-ink-body)',
                paddingTop: '3.5rem',
              }}>
                {n.noPostsYet}
              </p>
            ) : (
              <div>
                {notes.map((note) => (
                  <NoteCard key={note.slug} note={note} locale={locale} readMoreLabel={n.readMore} />
                ))}
              </div>
            )}
          </div>

          {/* ── Keep in touch ── */}
          <div style={{
            borderTop:     '1px solid rgba(var(--fg-rgb),0.07)',
            paddingTop:    '4rem',
            paddingBottom: '9rem',
          }}>
            <KeepInTouch variant="notes" locale={locale} />
          </div>

          <NextPage current="notes" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
