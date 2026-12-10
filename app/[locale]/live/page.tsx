import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import { splitEvents, type LiveEvent } from '@/data/events';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { PROSE_BOX } from '@/lib/layout';
import PageBanner from '@/components/PageBanner';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'live', { canonical: 'https://eriksjoholm.com/live', twitter: true });
}

function formatDate(iso: string, locale: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
}

/* Upcoming / past is decided from today's date (Europe/Zurich) every time the page is built; revalidating hourly keeps it fresh without any manual edit. */
export const revalidate = 3600;

/* Section labels, "Tickets" and "Festival page": dictionaries ui.live */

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

  const pastCountText: string | null = null;   // "N stages so far, across N countries…" line removed (Erik, 2026-12-07); text stays in dictionaries (live.upcoming.pastCount)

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
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: '0px' } as React.CSSProperties}>
      {eventsJsonLd.map((e) => (
        <script
          key={e['@id']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(e) }}
        />
      ))}


      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>

          {/* ── Hero ── */}
          <PageBanner image="/images/banners/tour-hero.jpg" title={t.nav.live} sub={l.subtitle} />

          {/* ── Upcoming ── */}
          <div style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
            <p style={{
              fontFamily:    'var(--font-inter)',
              fontSize:      '0.75rem',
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
                  {t.ui.live.noUpcoming}
                </p>
                <p style={{
                  fontFamily: 'var(--font-inter)',
                  fontSize:   '1rem',
                  color:      'var(--color-ink-body)',
                  lineHeight: 1.85,
                  maxWidth:   '44ch',
                  marginBottom: pastCountText ? '0.75rem' : '3rem',
                }}>
                  {l.upcoming.notesFirst.split(/(\[[^\]]+\])/).map((part: string, i: number) =>
                    part.startsWith('[')
                      ? <Link key={i} href="/notes#mailing-list" style={{ color: '#111', textDecoration: 'underline', textUnderlineOffset: '3px' }}>{part.slice(1, -1)}</Link>
                      : part
                  )}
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
              <ul style={{ marginBottom: '3rem' }}>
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
                        <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.75rem', color: 'var(--color-ink-meta)', letterSpacing: '0.06em', marginTop: '0.35rem' }}>
                          {event.note}
                        </p>
                      )}
                    </div>
                    <div className="mt-2 sm:mt-0 sm:text-right flex-shrink-0">
                      {event.date && (
                        <p style={{
                          fontFamily: 'var(--font-inter)',
                          fontSize:   '0.75rem',
                          color:      'var(--accent-ink)',
                          letterSpacing: '0.08em',
                          marginBottom: event.ticketUrl ? '0.5rem' : 0,
                        }}>
                          {formatDate(event.date, locale)}{event.time ? ` · ${event.time}` : ''}
                        </p>
                      )}
                      {event.ticketUrl && (
                        <a
                          href={event.ticketUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontFamily: 'var(--font-inter)',
                            fontSize: '0.75rem',
                            letterSpacing: '0.22em',
                            textTransform: 'uppercase',
                            color: 'var(--color-ink-meta)',
                            borderBottom: '1px solid rgba(var(--meta-rgb),0.3)',
                            paddingBottom: '2px',
                          }}
                          className="hover:text-[color:var(--accent-ink)] hover:border-[#C8922A] transition-colors duration-200"
                        >
                          {t.ui.live.tickets}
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
                            fontSize: '0.75rem',
                            letterSpacing: '0.22em',
                            textTransform: 'uppercase',
                            color: 'var(--color-ink-meta)',
                            borderBottom: '1px solid rgba(var(--meta-rgb),0.3)',
                            paddingBottom: '2px',
                          }}
                          className="hover:text-[color:var(--accent-ink)] hover:border-[#C8922A] transition-colors duration-200"
                        >
                          {t.ui.live.festivalPage}
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}

          </div>

          {/* ── Book Erik: heading, email, one button ── */}
          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '2rem', paddingBottom: '2rem' }}>
            <h2 style={{ fontFamily: 'var(--font-inter)', fontSize: '1.05rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '0.01em', color: 'var(--color-ink-primary)', margin: '0 0 0.75rem' }}>{t.form.bookTitle}</h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <a href="mailto:erik@eriksjoholm.com" style={{ fontFamily: 'var(--font-inter)', fontSize: '0.95rem', color: '#111', textDecoration: 'underline', textUnderlineOffset: '3px', display: 'inline-block', padding: '0.5rem 0' }}>erik@eriksjoholm.com</a>
              <Link href="/contact" className="ink-btn" style={{ fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#111', border: '1px solid #111', padding: '0.7rem 1.4rem', display: 'inline-block', alignSelf: 'flex-start' }}>{l.getInTouch.contactPage}</Link>
            </div>
          </div>


          {/* ── Past shows: ONE list at the bottom — dated events first (newest first), then the undated festivals/stages ── */}
          {(pastDated.length + pastEvents.length) > 0 && (
            <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '4rem', paddingBottom: '1rem' }}>
              <p style={{
                fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.35em', textTransform: 'uppercase',
                color: 'var(--color-ink-meta)', marginBottom: '2rem',
              }}>
                {t.ui.live.pastShows}
              </p>
              <ul>
                {[...pastDated, ...pastEvents].map((event: LiveEvent, i, arr) => (
                  <li
                    key={event.id}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    style={{ borderBottom: i === arr.length - 1 ? 'none' : '1px solid rgba(var(--fg-rgb),0.07)', padding: '1.4rem 0', opacity: 0.72 }}
                  >
                    <div>
                      <p className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1rem, 2.2vw, 1.15rem)', color: 'var(--color-ink-primary)', marginBottom: event.date ? '0.3rem' : 0 }}>
                        {event.date ? (event.title ?? event.venue ?? event.city) : (event.venue ?? event.title ?? event.city)}
                      </p>
                      {event.date && (
                        <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.75rem', color: 'var(--color-ink-body)', letterSpacing: '0.08em' }}>
                          {event.title && event.venue ? `${event.venue} · ` : ''}{event.city}, {event.country}
                        </p>
                      )}
                    </div>
                    <div className="mt-2 sm:mt-0 sm:text-right flex-shrink-0">
                      <p style={{ fontFamily: 'var(--font-inter)', fontSize: event.date ? '0.62rem' : '0.72rem', color: event.date ? 'var(--color-ink-meta)' : 'var(--color-ink-body)', letterSpacing: '0.08em', marginBottom: event.date && event.eventUrl ? '0.5rem' : 0 }}>
                        {event.date ? formatDate(event.date, locale) : `${event.city}, ${event.country}`}
                      </p>
                      {event.date && event.eventUrl && (
                        <a href={event.eventUrl} target="_blank" rel="noopener noreferrer"
                          style={{ fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-ink-meta)', borderBottom: '1px solid rgba(var(--meta-rgb),0.3)', paddingBottom: '2px' }}
                          className="hover:text-[color:var(--accent-ink)] hover:border-[#C8922A] transition-colors duration-200">
                          {t.ui.live.festivalPage}
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <NextPage current="live" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
