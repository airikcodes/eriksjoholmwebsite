import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BackNav from '@/components/BackNav';
import PageBanner from '@/components/PageBanner';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { PROSE_BOX, TYPE_SCALE_CSS } from '@/lib/layout';
import { CONCERT_CONCEPTS, CONCERT_FORMATS, CONCERT_MOMENTS, CONFIG_CONCERT_IDS, CONFIG_MOMENT_IDS } from '@/data/concertFormats';

/* One page per Moments card (baptism, wedding ceremony, farewell, milestone) and per concert (christmas, valentines, ...).
   Texts: dictionaries ui.concerts.moments.<id> / ui.concerts.concepts.<id>. Landing-page cards (components/MomentsGrid.tsx) link here. */

const LOCALES = ['en', 'de', 'es', 'sv', 'fi', 'it', 'fr', 'pt'];
const IDS = [...CONFIG_MOMENT_IDS, ...CONFIG_CONCERT_IDS] as readonly string[];

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => IDS.map((id) => ({ locale, id })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale, id } = await params;
  if (!hasLocale(locale) || !IDS.includes(id)) return {};
  const t = await getDictionary(locale);
  const c = t.ui.concerts as unknown as { moments: Record<string, { name: string; need?: string }>; concepts: Record<string, { name: string; text?: string }> };
  const name = c.moments[id]?.name ?? c.concepts[id]?.name ?? id;
  const desc = c.moments[id]?.need ?? c.concepts[id]?.text ?? '';
  return { title: `${name} — Erik Sjøholm`, description: desc };
}

const EYEBROW: React.CSSProperties = { fontFamily: 'var(--font-inter)', fontSize: '0.72rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-ink-body)', margin: '0 0 0.9rem' };
const BODY: React.CSSProperties = { fontFamily: 'var(--font-inter)', fontSize: '1.05rem', lineHeight: 1.85, color: 'var(--color-ink-body)', margin: '0 0 1.1rem', maxWidth: '58ch' };

export default async function ConcertDetailPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  if (!hasLocale(locale) || !IDS.includes(id)) notFound();
  const t = await getDictionary(locale);
  const ui = t.ui.concerts as unknown as {
    moments: Record<string, { name: string; need: string; offer: string }>;
    concepts: Record<string, { name: string; text: string; whoHeading?: string; soloName?: string; solo?: string; videosHeading?: string; videosSub?: string; duoName?: string; duo?: string; bandName?: string; band?: string; setHeading?: string; setText?: string }>;
    formats: Record<string, string>;
    setHeading: string; setText: string; formatsHeading: string; songsMight: string;
    writeMoment: string; writeFarewell: string; bookConcert: string; subtitle: string;
  };

  const moment = CONCERT_MOMENTS.find((m) => m.id === id);
  const concept = CONCERT_CONCEPTS.find((c) => c.id === id);
  const item = moment ?? concept;
  if (!item) notFound();
  const name = moment ? ui.moments[id]?.name : ui.concepts[id]?.name;
  const lead = moment ? ui.moments[id]?.need : ui.concepts[id]?.text;
  const offer = moment ? ui.moments[id]?.offer : undefined;
  const quiet = !!moment?.quiet;
  const photo = item.photo;
  const bookHref = `/${locale}/contact?concept=${id}#book-concert`;
  const bookLabel = moment ? (quiet ? ui.writeFarewell : ui.writeMoment) : ui.bookConcert;
  const WA_VIDEOS = [{ slug: 'speak-up', title: 'Speak up' }, { slug: 'ray-of-light', title: 'Ray of light' }, { slug: 'the-pearl', title: 'The Pearl' }];   // Walkabout album release concert (Erik's Top selection videos)
  const own = ui.concepts[id]?.band ? ui.concepts[id] : undefined;   // concerts with their own who/set text (Längs med vägen: a collaboration, not a solo evening)
  const lineups = CONCERT_FORMATS.filter((f) => item.works.includes(f.id));

  return (
    <main className="min-h-screen t3" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: '0px' } as React.CSSProperties}>
      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>
          <style>{TYPE_SCALE_CSS}</style>
          {/* 2026-12-09 QA: the sticky back link had no backdrop, so while scrolling it was printed straight over the photo, the text and the booking button.
              It now sits on a small page-coloured chip: invisible at the top of the page (same colour as the page), readable over everything below. */}
          <style>{`.concert-back .back-nav{background:var(--page-solid);padding:.55rem .9rem;margin:-.55rem 0 0 -.9rem;color:var(--color-ink-primary) !important}`}</style>
          <div className="concert-back" style={{ position: 'sticky', top: '2.75rem', zIndex: 30, height: 0, marginTop: '2.75rem' }}><BackNav href="/#concerts" label={t.nav.concerts} fixed /></div>   {/* level with the menu button, not above it */}
          <PageBanner
            image={['live', 'walkabout', 'langs-med-vagen'].includes(id) ? `/images/concerts/photo-${id === 'langs-med-vagen' ? 'lmv' : id}.jpg` : (photo?.src ?? '/videos/concerts-banner-poster-v3.jpg')}   /* the poster photo itself, cropped out of its cream frame */
            position={photo?.pos ?? '50% 40%'}
            /* 2026-12-09 QA: band photos keep their own shape. The default crops (3:2, and 4:5 on phones) cut two of the six musicians
               out of the Längs med vägen photo and the outer players out of the Walkabout one. */
            ratio={id === 'langs-med-vagen' ? '1083 / 833' : undefined}
            phoneRatio={id === 'langs-med-vagen' ? '1083 / 833' : id === 'walkabout' ? '4 / 3' : undefined}
            alt={photo?.alt ?? ''}
            title={name}
            sub={moment || id === 'walkabout' ? lead : `${lead} ${ui.concepts[id]?.setText ?? ui.setText}`}   /* walkabout: its description already says what the set text would repeat */
          />

          <section style={{ paddingBottom: '2.5rem' }}>
            {offer && <p style={{ ...BODY, fontSize: '1.15rem', color: 'var(--color-ink-primary)' }}>{offer}</p>}
            {moment && 'songs' in moment && moment.songs.length > 0 && (
              <p style={BODY}>{ui.songsMight.replace('{songs}', moment.songs.join(', '))}</p>
            )}
            <p style={{ margin: '1.6rem 0 0' }}>
              <Link href={bookHref} className="ink-btn" style={{ display: 'inline-block', fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#111', border: '1px solid #111', padding: '0.95rem 2rem' }}>{bookLabel}</Link>
            </p>
            {photo?.credit && <p style={{ ...EYEBROW, fontSize: '0.7rem', letterSpacing: '0.06em', textTransform: 'none', margin: '1.4rem 0 0' }}>{photo.credit}</p>}
          </section>

          {id === 'walkabout' && (
            <section style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.08)', padding: '2.5rem 0' }}>
              <p className="t3-sub" style={EYEBROW}>{ui.concepts[id]?.videosHeading}</p>
              <p style={{ ...BODY, marginBottom: '1.6rem' }}>{ui.concepts[id]?.videosSub}</p>
              <div style={{ display: 'grid', gap: '1.8rem' }}>
                {WA_VIDEOS.map((v) => (
                  <figure key={v.slug} style={{ margin: 0 }}>
                    <video controls preload="none" playsInline poster={`/videos/walkabout/${v.slug}.jpg`} style={{ width: '100%', aspectRatio: '16 / 9', background: '#000', display: 'block' }}>
                      <source src={`/videos/walkabout/${v.slug}.mp4`} type="video/mp4" />
                    </video>
                    <figcaption style={{ ...EYEBROW, margin: '0.7rem 0 0' }}>{v.title}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.08)', padding: moment ? '2.5rem 0' : '2.5rem 0 6rem' }}>
            <p className="t3-sub" style={EYEBROW}>{own?.whoHeading ?? ui.formatsHeading}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {own && [[own.soloName, own.solo], [own.duoName, own.duo], [own.bandName, own.band]].filter(([, d]) => d).map(([n, d]) => (
                <li key={n} style={{ margin: '0 0 1.1rem' }}>
                  <p className="t3-sub" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600, fontSize: '1.05rem', margin: '0 0 0.2rem', color: 'var(--color-ink-primary)' }}>{n}</p>
                  <p style={{ ...BODY, margin: 0 }}>{d}</p>
                </li>
              ))}
              {!own && lineups.map((f) => (
                <li key={f.id} style={{ margin: '0 0 1.1rem' }}>
                  <p className="t3-sub" style={{ fontFamily: 'var(--font-inter)', fontWeight: 600, fontSize: '1.05rem', margin: '0 0 0.2rem', color: 'var(--color-ink-primary)' }}>{f.name.replace(/^Erik Sjøholm /, '')}</p>
                  <p style={{ ...BODY, margin: 0 }}>{ui.formats[f.id] ?? f.description}</p>
                </li>
              ))}
            </ul>
          </section>

          {moment && <section style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.08)', padding: '2.5rem 0 6rem' }}>
            <p className="t3-sub" style={EYEBROW}>{own?.setHeading ?? ui.setHeading}</p>
            <p style={BODY}>{ui.concepts[id]?.setText ?? ui.setText}</p>
          </section>}
        </div>
      </div>
    </main>
  );
}
