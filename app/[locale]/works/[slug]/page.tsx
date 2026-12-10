import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BackNav from '@/components/BackNav';
import KeepInTouch from '@/components/KeepInTouch';
import StudioPhotos from '@/components/StudioPhotos';
import SinglesList from '@/components/SinglesList';
import LyricsTranslations from '@/components/LyricsTranslations';
import AlbumBg from '@/components/AlbumBg';
import Link from 'next/link';
import { works, albums, getWork, type Work } from '@/data/works';
import { localizeMeta } from '@/lib/meta-i18n';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { PROSE_BOX, TYPE_SCALE_CSS } from '@/lib/layout';

const LOCALES = ['en', 'de', 'es', 'sv', 'fi', 'it', 'fr', 'pt'];

export async function generateStaticParams() {
  const all = [...works, ...albums];
  return LOCALES.flatMap((locale) =>
    all.map((w) => ({ locale, slug: w.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};

  const title = `${work.title} — Erik Sjøholm`;
  const description = work.description
    ?? `${work.title}${work.meta ? ` — ${work.meta}` : ''} by Erik Sjøholm.`;

  return {
    title,
    description,
    alternates: { canonical: `https://eriksjoholm.com/works/${slug}` },
    openGraph: {
      title,
      description,
      url:    `https://eriksjoholm.com/works/${slug}`,
      images: [{ url: '/images/portrait.jpg', alt: work.title }],
      type:   'website',
    },
    twitter: {
      card:   'summary_large_image',
      title,
      images: ['/images/portrait.jpg'],
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();

  const work = getWork(slug);
  if (!work) notFound();

  const t = await getDictionary(locale);
  const isUpcoming = work.releaseStatus === 'upcoming';

  // For upcoming albums: resolve track entries for the singles-so-far list
  const trackWorks: Work[] = isUpcoming && work.tracks
    ? work.tracks.map((s) => getWork(s)).filter(Boolean) as Work[]
    : [];

  // If this work belongs to an album, resolve it so we can link back to it
  const albumWork: Work | undefined = work.album ? getWork(work.album) : undefined;

  // The description in the visitor's site language, when we have one; English (the base field) otherwise
  const description = work.descriptionTranslations?.[locale as 'en' | 'de' | 'es' | 'sv' | 'fi' | 'fr' | 'it' | 'pt'] ?? work.description;
  const descriptionHeading = work.descriptionHeading?.[locale as 'en' | 'de' | 'es' | 'sv' | 'fi' | 'fr' | 'it' | 'pt'] ?? work.descriptionHeading?.en;

  // ── Structured data (schema.org) ─────────────────────────────────────────
  // Releases (albums/EPs) get MusicAlbum; individual tracks get MusicRecording.
  // `storytelling` works have no clean schema.org music type, so they're skipped.
  const workUrl   = `https://eriksjoholm.com/works/${slug}`;
  const datePub   = work.releaseDate ?? (work.year ? String(work.year) : undefined);
  const artistRef = { '@id': 'https://eriksjoholm.com/#artist' };

  let musicJsonLd: Record<string, unknown> | null = null;
  if (work.workType === 'album' || work.workType === 'ep') {
    musicJsonLd = {
      '@context':   'https://schema.org',
      '@type':      'MusicAlbum',
      '@id':        `${workUrl}#release`,
      name:         work.title,
      byArtist:     artistRef,
      url:          workUrl,
      ...(work.coverImage ? { image: work.coverImage } : {}),
      ...(datePub ? { datePublished: datePub } : {}),
      ...(description ? { description } : {}),
      ...(work.workType === 'ep' ? { albumProductionType: 'https://schema.org/EPProductionType' } : {}),
      ...(work.tracks && work.tracks.length > 0
        ? { numTracks: work.tracks.length }
        : {}),
    };
  } else if (work.workType === 'song' || work.workType === 'single' || work.workType === 'collaboration') {
    musicJsonLd = {
      '@context':   'https://schema.org',
      '@type':      'MusicRecording',
      '@id':        `${workUrl}#recording`,
      name:         work.title,
      byArtist:     artistRef,
      url:          workUrl,
      ...(work.coverImage ? { image: work.coverImage } : {}),
      ...(datePub ? { datePublished: datePub } : {}),
      ...(description ? { description } : {}),
      ...(albumWork
        ? { inAlbum: { '@type': 'MusicAlbum', name: albumWork.title, url: `https://eriksjoholm.com/works/${albumWork.slug}` } }
        : {}),
      ...(work.lyrics ? { lyrics: { '@type': 'CreativeWork', text: work.lyrics } } : {}),
    };
  }

  return (
    <main className="min-h-screen t3" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)' }}>
      {musicJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(musicJsonLd) }}
        />
      )}

      {/* Fixed background — project photos if available, else static fallback */}
      {work.photos && work.photos.length > 0 ? (
        <AlbumBg photos={work.photos} />
      ) : (
        <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
          <div style={{
            position:           'absolute', inset: 0,
            backgroundImage:    'url(/images/bg/bg-01.jpg)',
            backgroundSize:     'cover',
            backgroundPosition: 'center top',
            opacity:            'calc(0.07 * var(--ghost-k))',
            filter: 'var(--ghost-filter)',
            mixBlendMode: 'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
          }} />
        </div>
      )}

      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>
          <style>{TYPE_SCALE_CSS}</style>

          {/* ── Header ── */}
          <div style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
            <BackNav href="/#songs" fixed label={t.nav.songs} />

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              {work.coverImage && (
                <img
                  src={work.coverImage}
                  alt={work.title}
                  style={{
                    width: '140px',
                    height: '140px',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-m)',
                    flexShrink: 0,
                    opacity: 0.92,
                    boxShadow: 'var(--cover-shadow)',
                  }}
                />
              )}

              <div style={{ minWidth: 0, paddingTop: '0.25rem' }}>
                <p className="t3-sub" style={{
                  display:       'none',
                  fontFamily:    'var(--font-inter)',
                  fontSize:      '0.75rem',
                  letterSpacing: '0.32em',
                  textTransform: 'uppercase',
                  color:         'var(--color-ink-meta)',
                  marginBottom:  '1rem',
                }}>
                  {`${work.year ?? ''} · ${(t.works.types as Record<string, string>)[work.workType] ?? work.workType}`.trim().replace(/^· /, '')}
                </p>

                <h1
                  className="font-[family-name:var(--font-cormorant)] font-light"
                  style={{
                    fontSize:     'clamp(2rem, 6vw, 3.5rem)',
                    color:        'var(--color-ink-primary)',
                    letterSpacing:'0.01em',
                    lineHeight:   1.05,
                  }}
                >
                  {work.title}
                </h1>

                {work.meta && (
                  <p className="t3-sub" style={{
                    fontFamily:    'var(--font-inter)',
                    fontSize:      '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color:         'var(--color-ink-meta)',
                    marginTop:     '0.9rem',
                  }}>
                    {localizeMeta(work.meta, locale)}
                  </p>
                )}

                {albumWork && (
                  <p style={{
                    fontFamily:    'var(--font-inter)',
                    fontSize:      '0.75rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color:         'var(--color-ink-meta)',
                    marginTop:     '0.9rem',
                  }}>
                    {t.works.fromAlbum}{' '}
                    <Link
                      href={`/${locale}/works/${albumWork.slug}`}
                      className="hover:text-[color:var(--color-ink-primary)] transition-colors duration-200"
                      style={{ color: 'var(--accent-ink)', textDecoration: 'none', borderBottom: '1px solid rgba(200,146,42,0.35)', paddingBottom: '1px' }}
                    >
                      {albumWork.title}
                    </Link>
                  </p>
                )}
              </div>
            </div>

          </div>

          {/* ── Listen (released only) ── */}
          {!isUpcoming && (work.spotifyUrl || work.tidalUrl || work.appleMusicUrl || work.youtubeMusicUrl) && (
            <div style={{ paddingBottom: '3rem' }}>
              <p className="t3-sub" style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '2rem',
              }}>
                {t.works.listen}
              </p>
              <div className="flex flex-wrap gap-6">
                {work.spotifyUrl && (
                  <a
                    href={work.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1DB954] transition-colors duration-200"
                    style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.75rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color:         'var(--color-ink-meta)',
                      borderBottom:  '1px solid rgba(var(--meta-rgb),0.3)',
                      paddingBottom: '2px',
                    }}
                  >
                    Spotify
                  </a>
                )}
                {work.tidalUrl && (
                  <a
                    href={work.tidalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#00FFFF] transition-colors duration-200"
                    style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.75rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color:         'var(--color-ink-meta)',
                      borderBottom:  '1px solid rgba(var(--meta-rgb),0.3)',
                      paddingBottom: '2px',
                    }}
                  >
                    Tidal
                  </a>
                )}
                {work.appleMusicUrl && (
                  <a
                    href={work.appleMusicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FA243C] transition-colors duration-200"
                    style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.75rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color:         'var(--color-ink-meta)',
                      borderBottom:  '1px solid rgba(var(--meta-rgb),0.3)',
                      paddingBottom: '2px',
                    }}
                  >
                    Apple Music
                  </a>
                )}
                {work.youtubeMusicUrl && (
                  <a
                    href={work.youtubeMusicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF0000] transition-colors duration-200"
                    style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.75rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color:         'var(--color-ink-meta)',
                      borderBottom:  '1px solid rgba(var(--meta-rgb),0.3)',
                      paddingBottom: '2px',
                    }}
                  >
                    YouTube Music
                  </a>
                )}
              </div>
            </div>
          )}

          {/* ── Description ── */}
          {description && (
            <div style={{ paddingBottom: '4rem' }}>
              {descriptionHeading && (
                <p className="t3-sub" style={{
                  fontFamily:    'var(--font-inter)',
                  fontSize:      '0.75rem',
                  letterSpacing: '0.35em',
                  textTransform: 'uppercase',
                  color:         'var(--color-ink-meta)',
                  marginBottom:  '2rem',
                }}>
                  {descriptionHeading}
                </p>
              )}
              {description.split('\n\n').map((para, i) => (
                <p key={i} style={{
                  fontFamily:   'var(--font-inter)',
                  fontSize:     '0.9rem',
                  color:        'var(--color-ink-body)',
                  lineHeight:   1.9,
                  maxWidth:     '52ch',
                  marginBottom: '1.25rem',
                }}>
                  {para}
                </p>
              ))}
            </div>
          )}

          {/* ── Lyrics, with translations when available ── */}
          {work.lyrics && work.lyricsTranslations && (
            <LyricsTranslations
              original={work.lyrics}
              originalLanguage={work.language === 'Swedish' ? 'sv' : 'en'}
              translations={work.lyricsTranslations as Record<string, string>}
              label={t.works.theLyric}
            />
          )}

          {/* ── Lyrics (no translations) ── */}
          {work.lyrics && !work.lyricsTranslations && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              <p className="t3-sub" style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '2rem',
              }}>
                {t.works.theLyric}
              </p>
              <div style={{
                borderLeft:  '1px solid rgba(200,146,42,0.2)',
                paddingLeft: '1.5rem',
              }}>
                <p
                  className="font-[family-name:var(--font-cormorant)] font-light italic"
                  style={{
                    fontSize:   'clamp(1rem, 2vw, 1.2rem)',
                    color:      'rgba(var(--ink-rgb),0.75)',
                    lineHeight: 2.1,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {work.lyrics}
                </p>
              </div>
            </div>
          )}

          {/* ── Story ── */}
          {work.story && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              <p className="t3-sub" style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '1.5rem',
              }}>
                {t.works.theStory}
              </p>
              <p style={{
                fontFamily: 'var(--font-inter)',
                fontSize:   '0.9rem',
                color:      'var(--color-ink-body)',
                lineHeight: 1.9,
                maxWidth:   '52ch',
              }}>
                {work.story}
              </p>
            </div>
          )}

          {/* ── Collaborator spotlight (any credit with a url) ── */}
          {work.credits && work.credits.some(c => c.url) && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              {work.credits.filter(c => c.url).map((credit, i) => (
                <div key={i}>
                  <p className="t3-sub" style={{
                    fontFamily:    'var(--font-inter)',
                    fontSize:      '0.75rem',
                    letterSpacing: '0.35em',
                    textTransform: 'uppercase',
                    color:         'var(--color-ink-meta)',
                    marginBottom:  '2rem',
                  }}>
                    {t.works.inCollabWith}
                  </p>
                  <a
                    href={credit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none', display: 'block' }}
                    className="group"
                  >
                    <h2
                      className="font-[family-name:var(--font-cormorant)] font-light group-hover:text-[color:var(--accent-ink)] transition-colors duration-200"
                      style={{
                        fontSize:     'clamp(2rem, 6vw, 3rem)',
                        color:        'var(--color-ink-primary)',
                        letterSpacing:'0.01em',
                        lineHeight:   1.05,
                        marginBottom: '0.6rem',
                      }}
                    >
                      {credit.name}
                    </h2>
                    <p style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.75rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color:         'var(--color-ink-meta)',
                      marginBottom:  '1.75rem',
                    }}>
                      {credit.role}
                    </p>
                    <span
                      className="group-hover:opacity-80 transition-opacity duration-200"
                      style={{
                        display:       'inline-flex',
                        alignItems:    'center',
                        gap:           '0.4rem',
                        fontFamily:    'var(--font-inter)',
                        fontSize:      '0.75rem',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color:         'var(--accent-ink)',
                        borderBottom:  '1px solid rgba(200,146,42,0.35)',
                        paddingBottom: '3px',
                      }}
                    >
                      {credit.url!.replace(/^https?:\/\//, '')}
                    </span>
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* ── Studio photos ── */}
          {work.photos && work.photos.length > 0 && (
            <StudioPhotos photos={work.photos} />
          )}

          {/* ── Singles so far (upcoming albums only) ── */}
          {isUpcoming && trackWorks.length > 0 && (
            <SinglesList tracks={trackWorks} locale={locale} label={t.works.singlesSoFarLabel} />
          )}

          {/* ── Behind the record ── */}
          {work.behindTheRecord && work.behindTheRecord.length > 0 && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              <p className="t3-sub" style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '2rem',
              }}>
                {t.works.behindRecord}
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', listStyle: 'none', padding: 0, margin: 0 }}>
                {work.behindTheRecord.map((note, i) => (
                  <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <span style={{
                      flexShrink:  0,
                      marginTop:   '0.55em',
                      width:       '4px',
                      height:      '4px',
                      borderRadius:'50%',
                      background:  'rgba(200,146,42,0.5)',
                    }} />
                    <p style={{
                      fontFamily: 'var(--font-inter)',
                      fontSize:   '0.85rem',
                      color:      'var(--color-ink-body)',
                      lineHeight: 1.85,
                      maxWidth:   '52ch',
                    }}>
                      {note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── From the Notes ── */}
          {work.relatedNotes && work.relatedNotes.length > 0 && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              <p className="t3-sub" style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '2rem',
              }}>
                {t.works.fromTheNotes}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {work.relatedNotes.map((noteSlug) => (
                  <Link
                    key={noteSlug}
                    href={`/${locale}/notes/${noteSlug}`}
                    style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.75rem',
                      letterSpacing: '0.08em',
                      color:         'var(--accent-ink)',
                      textDecoration: 'none',
                    }}
                    className="hover:text-[color:var(--color-ink-primary)] transition-colors duration-200"
                  >
                    {t.works.readInNotes}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ── Part of an album ── */}
          {albumWork && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              <p className="t3-sub" style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '2rem',
              }}>
                {t.works.partOfAlbum}
              </p>
              <Link
                href={`/${locale}/works/${albumWork.slug}`}
                className="group"
                style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', textDecoration: 'none' }}
              >
                {albumWork.coverImage && (
                  <img
                    src={albumWork.coverImage}
                    alt=""
                    width={72}
                    height={72}
                    style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 'var(--radius-s)', opacity: 0.9, flexShrink: 0 }}
                  />
                )}
                <div style={{ minWidth: 0 }}>
                  <p
                    className="font-[family-name:var(--font-cormorant)] font-light group-hover:text-[color:var(--accent-ink)] transition-colors duration-200"
                    style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', color: 'var(--color-ink-primary)', lineHeight: 1.15 }}
                  >
                    {albumWork.title}
                  </p>
                  {albumWork.meta && (
                    <p style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.75rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color:         'var(--color-ink-meta)',
                      marginTop:     '0.4rem',
                    }}>
                      {localizeMeta(albumWork.meta, locale)}
                    </p>
                  )}
                  <p style={{
                    fontFamily:    'var(--font-inter)',
                    fontSize:      '0.75rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color:         'var(--accent-ink)',
                    marginTop:     '0.9rem',
                  }}>
                    {t.works.seeAlbum}
                  </p>
                </div>
              </Link>
            </div>
          )}

          {/* ── Credits ── */}
          {work.credits && work.credits.length > 0 && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              <p className="t3-sub" style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '2rem',
              }}>
                {t.works.credits}
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {work.credits.map((credit, i) => (
                  <li
                    key={i}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    style={{ borderBottom: '1px solid rgba(var(--fg-rgb),0.05)', padding: '1rem 0' }}
                  >
                    {credit.url ? (
                      <a
                        href={credit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-[family-name:var(--font-cormorant)] font-light hover:text-[color:var(--accent-ink)] transition-colors duration-200"
                        style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'var(--color-ink-primary)', textDecoration: 'none' }}
                      >
                        {credit.name}
                      </a>
                    ) : (
                      <p
                        className="font-[family-name:var(--font-cormorant)] font-light"
                        style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', color: 'var(--color-ink-primary)' }}
                      >
                        {credit.name}
                      </p>
                    )}
                    <p style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.75rem',
                      color:         'var(--color-ink-body)',
                      letterSpacing: '0.08em',
                      marginTop:     '0.2rem',
                    }}>
                      {credit.role}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Supported by ── */}
          {work.funders && work.funders.length > 0 && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              <p className="t3-sub" style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.75rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '2rem',
              }}>
                {t.works.supportedBy}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center' }}>
                {work.funders.map((funder) => (
                  <a
                    key={funder.url}
                    href={funder.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={funder.name}
                    className="funder-logo"
                  >
                    <img
                      src={funder.logo}
                      alt={funder.logoAlt ?? funder.name}
                      height={38}
                      style={{ height: '38px', width: 'auto', display: 'block' }}
                    />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* ── Keep in touch ── */}
          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '9rem' }}>
            <KeepInTouch
              variant="work"
              locale={locale}
              overrideBody={isUpcoming
                ? t.ui.works.notify.replace('{title}', work.title)
                : undefined}
            />
          </div>

        </div>
      </div>
    </main>
  );
}
