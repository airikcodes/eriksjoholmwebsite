import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BackNav from '@/components/BackNav';
import KeepInTouch from '@/components/KeepInTouch';
import { getNote, getNoteSlugs, formatNoteDate } from '@/lib/notes';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { PROSE_BOX } from '@/lib/layout';

export const revalidate = false; // static — revalidated only on redeploy

const LOCALES = ['en', 'de', 'es', 'sv', 'fi', 'it', 'fr', 'pt'];

export async function generateStaticParams() {
  const slugs = await getNoteSlugs();
  return LOCALES.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const note = await getNote(slug, locale);
  if (!note) return {};

  const title = `${note.title} — Erik Sjøholm`;
  const description = note.excerpt ?? 'Notes by Erik Sjøholm.';
  const image = note.coverImage ?? '/images/portrait.jpg';

  return {
    title,
    description,
    alternates: { canonical: `https://eriksjoholm.com/notes/${slug}` },
    openGraph: {
      title,
      description,
      url:    `https://eriksjoholm.com/notes/${slug}`,
      images: [{ url: image, alt: note.title }],
      type:   'article',
    },
    twitter: {
      card:        'summary_large_image',
      title,
      description,
      images:      [image],
    },
  };
}

export default async function NotePost({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();

  const [t, note] = await Promise.all([
    getDictionary(locale),
    getNote(slug, locale),
  ]);

  if (!note) notFound();

  const n = t.notes;
  const date = formatNoteDate(note.date, locale);
  const url = `https://eriksjoholm.com/notes/${slug}`;

  const jsonLd = {
    '@context':        'https://schema.org',
    '@type':           'BlogPosting',
    '@id':              `${url}#article`,
    headline:           note.title,
    description:        note.excerpt ?? undefined,
    datePublished:       note.date || undefined,
    url,
    mainEntityOfPage:   url,
    image:              note.coverImage ?? 'https://eriksjoholm.com/images/portrait.jpg',
    author:             { '@id': 'https://eriksjoholm.com/#artist' },
    isPartOf:           { '@id': 'https://eriksjoholm.com/#website' },
  };

  return (
    <main className="min-h-screen jx" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Fixed background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <div style={{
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

          {/* ── Header ── */}
          <div style={{ paddingTop: '5.5rem', paddingBottom: '3.5rem' }}>
            <BackNav href="/notes" label={n.backToNotes} />

            {date && (
              <p style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '1.5rem',
              }}>
                {date}
              </p>
            )}

            <h1
              className="font-[family-name:var(--font-cormorant)] font-light"
              style={{
                fontSize:     'clamp(2.2rem, 6vw, 3.75rem)',
                color:        'var(--color-ink-primary)',
                letterSpacing:'0.01em',
                lineHeight:   1.05,
                marginBottom: note.excerpt ? '1.25rem' : 0,
              }}
            >
              {note.title}
            </h1>

            {note.excerpt && (
              <p style={{
                fontFamily: 'var(--font-inter)',
                fontSize:   '1rem',
                color:      'var(--color-ink-body)',
                lineHeight: 1.75,
                maxWidth:   '44ch',
              }}>
                {note.excerpt}
              </p>
            )}

            <span className="block" style={{ width: '2rem', height: '1px', background: '#C8922A', marginTop: '2.5rem' }} />
          </div>

          {/* ── Body ── */}
          {note.contentHtml ? (
            <div
              className="notes-content"
              style={{ paddingBottom: '5rem' }}
              dangerouslySetInnerHTML={{ __html: note.contentHtml }}
            />
          ) : null}

          {/* ── Keep in touch ── */}
          <div style={{
            borderTop:     '1px solid rgba(var(--fg-rgb),0.07)',
            paddingTop:    '4rem',
            paddingBottom: '2rem',
          }}>
            <KeepInTouch variant="note" locale={locale} />
          </div>

          {/* ── Back link ── */}
          <div style={{ paddingTop: '3rem', paddingBottom: '9rem' }}>
            <Link
              href="/notes"
              style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                borderBottom:  '1px solid rgba(var(--meta-rgb),0.35)',
                paddingBottom: '2px',
                textDecoration:'none',
              }}
              className="hover:text-[color:var(--accent-ink)] hover:border-[#C8922A] transition-colors duration-200"
            >
              ← {n.backToNotes}
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}
