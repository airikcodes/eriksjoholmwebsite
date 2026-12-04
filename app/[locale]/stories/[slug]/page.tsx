import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import BackNav from '@/components/BackNav';
import { getShowPage, localizeShow } from '@/data/shows';
import { getDictionary, hasLocale } from '@/lib/dictionaries';

type Params = { locale: string; slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, locale } = await params;
  const base = getShowPage(slug);
  if (!base) return {};
  const show = localizeShow(base, locale);
  const title = `${show.title} \u2014 Erik Sj\u00f8holm`;
  const url = `https://eriksjoholm.com/stories/${show.slug}`;
  const description = show.tagline && show.kind ? `${show.title}: ${show.tagline}. ${show.kind}.` : `${show.title} \u2014 Erik Sj\u00f8holm`;
  return {
    title,
    description,
    alternates: { canonical: url },
    // placeholder shows stay out of search until their text is real (remove `placeholder` in data/shows.ts)
    ...(show.placeholder ? { robots: { index: false, follow: false } } : {}),
    openGraph: { title, description, url, images: [{ url: show.heroImage, alt: show.heroAlt }], type: 'website' },
  };
}

const EYEBROW: React.CSSProperties = {
  fontFamily: 'var(--font-inter)', fontSize: '0.7rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--color-ink-meta)',
};
const H2: React.CSSProperties = {
  fontSize: 'clamp(1.9rem, 4.6vw, 2.8rem)', lineHeight: 1.08, letterSpacing: '0.01em', color: 'var(--color-ink-primary)', margin: '0.9rem 0 1.6rem',
};
const BODY: React.CSSProperties = {
  fontFamily: 'var(--font-inter)', fontSize: '0.95rem', lineHeight: 1.85, color: 'var(--color-ink-body)', maxWidth: '62ch', margin: '0 0 1.2rem',
};
const SECTION: React.CSSProperties = { borderTop: '1px solid rgba(var(--fg-rgb),0.07)', padding: '4.5rem 0' };

export default async function ShowPageRoute({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const base = getShowPage(slug);
  if (!base) notFound();
  const show = localizeShow(base, locale);
  const t = await getDictionary(locale);
  const sp = t.showPage;
  const riderLabel: Record<string, string> = { format: sp.format, duration: sp.duration, language: sp.language, stage: sp.stage, lighting: sp.lighting, sound: sp.sound };
  const mailto = `mailto:${show.bookingEmail}?subject=${encodeURIComponent(show.bookingSubject)}`;
  const bookLabel = sp.bookShow.replace('{title}', show.title);
  const caption = show.captionKey ? (t.book as unknown as Record<string, string>)[show.captionKey] : undefined;
  let n = 0;
  const num = () => String(++n).padStart(2, '0');
  const hasTour = !!show.tourText || show.venues.length > 0 || show.photos.length > 0;

  const head = (n: string, label: string, id: string) => (
    <>
      <p style={EYEBROW}>{n}</p>
      <h2 id={id} className="font-[family-name:var(--font-cormorant)] font-light" style={H2}>{label}</h2>
    </>
  );

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)' }}>
      {/* Top photo band (light theme; a faint ghost in dark) */}
      <link rel="preload" as="image" href={show.heroImage} fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position: "absolute", inset: 0,
          backgroundImage: `url(${show.heroImage})`,
          backgroundSize: "cover", backgroundPosition: "50% 50%",
          opacity: 'calc(0.06 * var(--ghost-k))',
          filter: 'var(--ghost-filter)',
          mixBlendMode: 'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }} />
      </div>
      <div className="relative" style={{ zIndex: 1 }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 1.5rem' }}>
          <header style={{ paddingTop: '5.5rem', paddingBottom: '3rem' }}>
            <BackNav href="/stories" label={t.nav.stories} />
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{ fontSize: 'clamp(3rem, 9vw, 6rem)', color: 'var(--color-ink-primary)', letterSpacing: '0.02em', lineHeight: 0.95, marginBottom: '2rem' }}
            >
              {show.title}
            </h1>
            {show.tagline && <p className="body-copy hero-sub" style={{ maxWidth: '52ch', marginBottom: '1.75rem' }}>{show.tagline}</p>}
            <span className="block" style={{ width: '2rem', height: '1px', background: '#C8922A', marginBottom: '1.75rem' }} />
            {show.kind && <p style={{ ...EYEBROW, marginBottom: '1rem' }}>{show.kind}</p>}
            {show.intro && <p style={{ ...BODY, fontSize: '1.05rem' }}>{show.intro}</p>}
            {show.facts && <p style={{ ...EYEBROW, letterSpacing: '0.16em', marginBottom: '1.75rem' }}>{show.facts}</p>}
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="#booking" className="show-cta">{bookLabel}</a>
              {show.trailerYoutubeId && (
                <a href="#watch" style={{ ...EYEBROW, color: 'var(--color-ink-body)', borderBottom: '1px solid rgba(var(--meta-rgb),0.35)', paddingBottom: '2px', textDecoration: 'none' }}>{sp.watchTrailer}</a>
              )}
            </div>
          </header>

          <section aria-labelledby="show" style={SECTION}>
            {head(num(), sp.theShow, 'show')}
            <p className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1.4rem, 3.2vw, 1.9rem)', lineHeight: 1.3, color: 'var(--color-ink-primary)', maxWidth: '36ch', margin: '0 0 1.8rem' }}>{show.lead ?? caption}</p>
            {show.about.map((p) => <p key={p} style={BODY}>{p}</p>)}
          </section>

          {show.trailerYoutubeId && (
            <section aria-labelledby="watch" style={SECTION}>
              {head(num(), sp.trailer, 'watch')}
              <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%', borderRadius: '3px', overflow: 'hidden', background: '#000' }}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${show.trailerYoutubeId}`}
                  title={show.trailerTitle ?? show.title}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                />
              </div>
            </section>
          )}

          {show.quotes.length > 0 && (
          <section aria-labelledby="praise" style={SECTION}>
            {head(num(), sp.audiences, 'praise')}
            <div style={{ display: 'grid', gap: '2.2rem' }}>
              {show.quotes.map((q) => (
                <figure key={q.name} style={{ margin: 0 }}>
                  <blockquote className="font-[family-name:var(--font-cormorant)] font-light" style={{ margin: 0, fontSize: 'clamp(1.35rem, 3vw, 1.8rem)', lineHeight: 1.35, fontStyle: 'italic', color: 'var(--color-ink-primary)', maxWidth: '40ch' }}>
                    &ldquo;{q.text}&rdquo;
                  </blockquote>
                  <figcaption style={{ ...EYEBROW, letterSpacing: '0.16em', marginTop: '0.8rem' }}>{q.name}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          )}

          {hasTour && (
          <section aria-labelledby="tour" style={SECTION}>
            {head(num(), sp.onTour, 'tour')}
            {show.tourText && <p style={BODY}>{show.tourText}</p>}
            {show.venues.length > 0 && <ul style={{ listStyle: 'none', margin: '1.6rem 0 2.4rem', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.4rem', fontFamily: 'var(--font-inter)', fontSize: '0.85rem', color: 'var(--color-ink-body)' }}>
              {show.venues.map((v) => <li key={v}>{v}</li>)}
            </ul>}
            {show.photos.length > 0 && <div className="show-photos">
              {show.photos.map((p) => (
                <Image key={p.src} src={p.src} alt={p.alt} width={1600} height={1200} sizes="(min-width: 900px) 280px, 90vw" loading="lazy" />
              ))}
            </div>}
          </section>

          )}

          {show.rider.length > 0 && (
          <section aria-labelledby="rider" style={SECTION}>
            {head(num(), sp.rider, 'rider')}
            <dl className="show-rider">
              {show.rider.map((r) => (
                <div key={r.label}>
                  <dt style={EYEBROW}>{riderLabel[r.label]}</dt>
                  <dd style={{ ...BODY, margin: '0.35rem 0 0' }}>{r.value}</dd>
                </div>
              ))}
            </dl>
            {show.riderNote && <p style={{ ...BODY, marginTop: '1.6rem' }}>{show.riderNote}</p>}
          </section>
          )}

          <section aria-labelledby="booking" style={{ ...SECTION, paddingBottom: '9rem' }}>
            {head(num(), sp.book, 'booking')}
            {show.bookingHeading && <p className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1.4rem, 3.2vw, 1.9rem)', lineHeight: 1.3, margin: '0 0 1rem' }}>{show.bookingHeading}</p>}
            <p style={BODY}>{show.bookingText}</p>
            <p style={{ margin: '1.8rem 0 0', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <a href={mailto} className="show-cta">{bookLabel}</a>
              <a href={mailto} style={{ fontFamily: 'var(--font-inter)', fontSize: '0.9rem', color: 'var(--color-ink-body)' }}>{show.bookingEmail}</a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
