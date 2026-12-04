import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import BackNav from '@/components/BackNav';
import KeepInTouch from '@/components/KeepInTouch';
import { splitEvents, type LiveEvent } from '@/data/events';
import { getDictionary, hasLocale } from '@/lib/dictionaries';

export const metadata: Metadata = {
  title: 'Live — Erik Sjøholm',
  description:
    'Upcoming concerts, storytelling performances, and past stages across Europe by Erik Sjøholm.',
  alternates: { canonical: 'https://eriksjoholm.com/live' },
  openGraph: {
    title: 'Live — Erik Sjøholm',
    description: 'Concerts, storytelling performances, and live appearances.',
    url: 'https://eriksjoholm.com/live',
    images: [{ url: '/images/portrait.jpg', width: 800, height: 800, alt: 'Erik Sjøholm' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live — Erik Sjøholm',
    images: ['/images/portrait.jpg'],
  },
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' });
}

/* Upcoming / past is decided from today's date (Europe/Zurich) every time the page is built; revalidating hourly keeps it fresh without any manual edit. */
export const revalidate = 3600;

/* English-only strings for now (also listed in Claude outputs/translation_todo.md) */
const STR_PAST_SHOWS = 'Past shows';
const STR_NO_UPCOMING = 'No upcoming shows right now';

export default async function LivePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const l = t.live;
  const { upcoming: upcomingEvents, pastDated, undatedPast: pastEvents } = splitEvents();

  const pastCountText = pastEvents.length > 0
    ? l.upcoming.pastCount
        .replace('{count}', String(pastEvents.length))
        .replace('{countries}', String(new Set(pastEvents.map((e) => e.country)).size))
    : null;

  // Structured data: only upcoming shows — schema.org/Google guidance is to markup
  // scheduled events, not a historical record of past ones.
  const eventsJsonLd = upcomingEvents.map((e) => ({
    '@context':  'https://schema.org',
    '@type':     e.eventType === 'storytelling-performance' ? 'TheaterEvent' : 'MusicEvent',
    '@id':       `https://eriksjoholm.com/live#${e.id}`,
    name:        e.title ?? `Erik Sjøholm in ${e.city}`,
    ...(e.date ? { startDate: e.date } : {}),
    eventAttendanceMode:  'https://schema.org/OfflineEventAttendanceMode',
    eventStatus:          'https://schema.org/EventScheduled',
    location: {
      '@type':  'Place',
      name:     e.venue ?? `${e.city}, ${e.country}`,
      address: {
        '@type':          'PostalAddress',
        addressLocality:  e.city,
        addressCountry:   e.country,
      },
    },
    performer: { '@id': 'https://eriksjoholm.com/#artist' },
    ...(e.eventUrl ? { url: e.eventUrl } : {}),
    ...(e.ticketUrl ? { offers: { '@type': 'Offer', url: e.ticketUrl, availability: 'https://schema.org/InStock' } } : {}),
  }));

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)' }}>
      {eventsJsonLd.map((e) => (
        <script
          key={e['@id']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(e) }}
        />
      ))}

      {/* Fixed background */}
      <link rel="preload" as="image" href="/images/banners/live.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position:           'absolute', inset: 0,
          backgroundImage:    'url(/images/banners/live.jpg)',
          backgroundSize:     'cover',
          backgroundPosition: "50% 50%",
          opacity:            'calc(0.08 * var(--ghost-k))',
          filter: 'var(--ghost-filter)',
          mixBlendMode: 'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }} />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 1.5rem' }}>

          {/* ── Hero ── */}
          <div style={{ paddingTop: '5.5rem', paddingBottom: '5rem' }}>
            <BackNav />
            <p style={{
              fontFamily:    'var(--font-inter)',
              fontSize:      '0.7rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color:         'var(--color-ink-meta)',
              marginBottom:  '1.25rem',
            }}>
              {l.eyebrow}
            </p>
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{
                fontSize:     'clamp(3rem, 9vw, 6rem)',
                color:        'var(--color-ink-primary)',
                letterSpacing:'0.02em',
                lineHeight:   0.95,
              }}
            >
              {t.nav.live}
            </h1>
            <p className="hero-sub">{l.subtitle}</p>
            <span className="block" style={{ width: '2rem', height: '1px', background: '#C8922A', marginTop: '2.5rem' }} />
          </div>

          {/* ── Upcoming ── */}
          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '5rem' }}>
            <p style={{
              fontFamily:    'var(--font-inter)',
              fontSize:      '0.7rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color:         'var(--color-ink-meta)',
              marginBottom:  '3rem',
            }}>
              {l.upcoming.label}
            </p>

            {upcomingEvents.length === 0 ? (
              <>
                <p
                  className="font-[family-name:var(--font-cormorant)] font-light"
                  style={{
                    fontSize:     'clamp(1.4rem, 3.5vw, 2rem)',
                    color:        'var(--color-ink-primary)',
                    lineHeight:   1.3,
                    marginBottom: '1.5rem',
                  }}
                >
                  {STR_NO_UPCOMING}
                </p>
                <p style={{
                  fontFamily: 'var(--font-inter)',
                  fontSize:   '1rem',
                  color:      'var(--color-ink-body)',
                  lineHeight: 1.85,
                  maxWidth:   '44ch',
                  marginBottom: pastCountText ? '0.75rem' : '3rem',
                }}>
                  {l.upcoming.notesFirst}
                </p>
                {pastCountText && (
                  <p style={{
                    fontFamily: 'var(--font-inter)',
                    fontSize:   '0.85rem',
                    color:      'var(--color-ink-meta)',
                    lineHeight: 1.7,
                    maxWidth:   '44ch',
                    marginBottom: '3rem',
                  }}>
                    {pastCountText}
                  </p>
                )}
              </>
            ) : (
              <ul style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', marginBottom: '3rem' }}>
                {upcomingEvents.map((event) => (
                  <li
                    key={event.id}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    style={{ borderBottom: '1px solid rgba(var(--fg-rgb),0.07)', padding: '1.75rem 0' }}
                  >
                    <div>
                      {event.title && (
                        <p
                          className="font-[family-name:var(--font-cormorant)] font-light"
                          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', color: 'var(--color-ink-primary)', marginBottom: '0.35rem' }}
                        >
                          {event.title}
                        </p>
                      )}
                      <p style={{
                        fontFamily: 'var(--font-inter)',
                        fontSize:   '0.75rem',
                        color:      'var(--color-ink-body)',
                        letterSpacing: '0.08em',
                      }}>
                        {event.venue ? `${event.venue} · ` : ''}{event.city}, {event.country}
                      </p>
                      {event.note && (
                        <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.72rem', color: 'var(--color-ink-meta)', letterSpacing: '0.06em', marginTop: '0.35rem' }}>
                          {event.note}
                        </p>
                      )}
                    </div>
                    <div className="mt-2 sm:mt-0 sm:text-right flex-shrink-0">
                      {event.date && (
                        <p style={{
                          fontFamily: 'var(--font-inter)',
                          fontSize:   '0.62rem',
                          color:      'var(--accent-ink)',
                          letterSpacing: '0.08em',
                          marginBottom: event.ticketUrl ? '0.5rem' : 0,
                        }}>
                          {formatDate(event.date)}{event.time ? ` · ${event.time}` : ''}
                        </p>
                      )}
                      {event.ticketUrl && (
                        <a
                          href={event.ticketUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontFamily: 'var(--font-inter)',
                            fontSize: '0.7rem',
                            letterSpacing: '0.22em',
                            textTransform: 'uppercase',
                            color: 'var(--color-ink-meta)',
                            borderBottom: '1px solid rgba(var(--meta-rgb),0.3)',
                            paddingBottom: '2px',
                          }}
                          className="hover:text-[color:var(--accent-ink)] hover:border-[#C8922A] transition-colors duration-200"
                        >
                          Tickets
                        </a>
                      )}
                      {event.eventUrl && (
                        <a
                          href={event.eventUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-block',
                            marginLeft: event.ticketUrl ? '1.25rem' : 0,
                            fontFamily: 'var(--font-inter)',
                            fontSize: '0.7rem',
                            letterSpacing: '0.22em',
                            textTransform: 'uppercase',
                            color: 'var(--color-ink-meta)',
                            borderBottom: '1px solid rgba(var(--meta-rgb),0.3)',
                            paddingBottom: '2px',
                          }}
                          className="hover:text-[color:var(--accent-ink)] hover:border-[#C8922A] transition-colors duration-200"
                        >
                          Festival page
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <KeepInTouch variant="live" locale={locale} />
          </div>

          {/* ── Past shows (dated events whose day has passed; newest first, quieter, no ticket button) ── */}
          {pastDated.length > 0 && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '4rem' }}>
              <p style={{
                fontFamily: 'var(--font-inter)', fontSize: '0.7rem', letterSpacing: '0.35em', textTransform: 'uppercase',
                color: 'var(--color-ink-meta)', marginBottom: '2rem',
              }}>
                {STR_PAST_SHOWS}
              </p>
              <ul style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)' }}>
                {pastDated.map((event: LiveEvent) => (
                  <li
                    key={event.id}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    style={{ borderBottom: '1px solid rgba(var(--fg-rgb),0.07)', padding: '1.4rem 0', opacity: 0.72 }}
                  >
                    <div>
                      {event.title && (
                        <p className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1rem, 2.2vw, 1.15rem)', color: 'var(--color-ink-primary)', marginBottom: '0.3rem' }}>
                          {event.title}
                        </p>
                      )}
                      <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.72rem', color: 'var(--color-ink-body)', letterSpacing: '0.08em' }}>
                        {event.venue ? `${event.venue} · ` : ''}{event.city}, {event.country}
                      </p>
                    </div>
                    <div className="mt-2 sm:mt-0 sm:text-right flex-shrink-0">
                      <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.62rem', color: 'var(--color-ink-meta)', letterSpacing: '0.08em', marginBottom: event.eventUrl ? '0.5rem' : 0 }}>
                        {formatDate(event.date as string)}
                      </p>
                      {event.eventUrl && (
                        <a href={event.eventUrl} target="_blank" rel="noopener noreferrer"
                          style={{ fontFamily: 'var(--font-inter)', fontSize: '0.66rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-ink-meta)', borderBottom: '1px solid rgba(var(--meta-rgb),0.3)', paddingBottom: '2px' }}
                          className="hover:text-[color:var(--accent-ink)] hover:border-[#C8922A] transition-colors duration-200">
                          Festival page
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Songs of the Seasons ── */}
          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '5rem' }}>
            <p style={{
              fontFamily:    'var(--font-inter)',
              fontSize:      '0.7rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color:         'var(--color-ink-meta)',
              marginBottom:  '1.25rem',
            }}>
              {l.concertSeries.label}
            </p>
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light"
              style={{
                fontSize:     'clamp(2rem, 5vw, 3.5rem)',
                color:        'var(--color-ink-primary)',
                lineHeight:   1.05,
                marginBottom: '2rem',
              }}
            >
              Songs of<br />the Seasons
            </h2>
            <p style={{
              fontFamily: 'var(--font-inter)',
              fontSize:   '1rem',
              color:      'var(--color-ink-body)',
              lineHeight: 1.9,
              maxWidth:   '50ch',
              marginBottom: '2rem',
            }}>
              {l.concertSeries.desc1}
            </p>
            <p style={{
              fontFamily: 'var(--font-inter)',
              fontSize:   '1rem',
              color:      'var(--color-ink-body)',
              lineHeight: 1.9,
              maxWidth:   '50ch',
              marginBottom: '2.5rem',
            }}>
              {l.concertSeries.desc2}
            </p>
          </div>

          {/* ── Past stages ── */}
          {pastEvents.length > 0 && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '5rem' }}>
              <p style={{
                fontFamily:    'var(--font-inter)',
                fontSize:      '0.7rem',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:         'var(--color-ink-meta)',
                marginBottom:  '0',
              }}>
                {l.pastStages}
              </p>
              <ul style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', marginTop: '1.25rem' }}>
                {pastEvents.map((event) => (
                  <li
                    key={event.id}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    style={{ borderBottom: '1px solid rgba(var(--fg-rgb),0.07)', padding: '1.6rem 0' }}
                  >
                    <p
                      className="font-[family-name:var(--font-cormorant)] font-light"
                      style={{ fontSize: 'clamp(1rem, 2.2vw, 1.2rem)', color: 'var(--color-ink-primary)' }}
                    >
                      {event.venue ?? event.title ?? event.city}
                    </p>
                    <p style={{
                      fontFamily:    'var(--font-inter)',
                      fontSize:      '0.72rem',
                      color:         'var(--color-ink-body)',
                      letterSpacing: '0.08em',
                      flexShrink:    0,
                      marginTop:     '0.3rem',
                    }}>
                      {event.city}, {event.country}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Contact for shows ── */}
          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '9rem' }}>
            <p style={{
              fontFamily:    'var(--font-inter)',
              fontSize:      '0.7rem',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color:         'var(--color-ink-meta)',
              marginBottom:  '1.25rem',
            }}>
              {l.getInTouch.label}
            </p>
            <h2
              className="font-[family-name:var(--font-cormorant)] font-light"
              style={{
                fontSize:     'clamp(2rem, 5vw, 3.5rem)',
                color:        'var(--color-ink-primary)',
                lineHeight:   1.05,
                marginBottom: '1.75rem',
              }}
            >
              {l.getInTouch.heading}
            </h2>
            <p style={{
              fontFamily: 'var(--font-inter)',
              fontSize:   '1rem',
              color:      'var(--color-ink-body)',
              lineHeight: 1.9,
              maxWidth:   '48ch',
              marginBottom: '2rem',
            }}>
              {l.getInTouch.desc}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <a
                href="mailto:erik@eriksjoholm.com"
                className="font-[family-name:var(--font-cormorant)] font-light hover:text-[color:var(--color-ink-primary)] transition-colors duration-200"
                style={{
                  fontSize:     'clamp(1.1rem, 2.5vw, 1.45rem)',
                  letterSpacing:'0.03em',
                  color:        'var(--accent-ink)',
                }}
              >
                erik@eriksjoholm.com
              </a>
              <Link
                href="/contact"
                style={{
                  fontFamily:    'var(--font-inter)',
                  fontSize:      '0.7rem',
                  letterSpacing: '0.25em',
                  textTransform: 'uppercase',
                  color:         'var(--color-ink-meta)',
                  borderBottom:  '1px solid rgba(var(--meta-rgb),0.35)',
                  paddingBottom: '2px',
                  display:       'inline-block',
                }}
                className="hover:text-[color:var(--accent-ink)] hover:border-[#C8922A] transition-colors duration-200"
              >
                {l.getInTouch.contactPage}
              </Link>
            </div>
          </div>

          <NextPage current="live" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
