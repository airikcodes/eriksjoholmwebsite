import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getShowPage, localizeShow } from '@/data/shows';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { WIDE_BOX, HERO_BANNER_H } from '@/lib/layout';
import BackNav from '@/components/BackNav';
import HeroTitle from '@/components/HeroTitle';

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
  fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.35em', textTransform: 'uppercase', color: 'var(--color-ink-meta)',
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
  const lbl = (k: string, en: string) => (sp as unknown as Record<string, string | undefined>)[k] ?? en;   // new labels: English fallback, so other locale files need no edit
  const bookHref = `/${locale}#book-storytelling-${show.slug}`;   // home booking sheet, Storytelling show tab with this show preselected
  // GLENN keeps its original layout and labels; pages with the newer fields (cover, songs, credits) use the newer order.
  const modern = !!(show.cover || show.songs?.length || show.credits?.length || show.archive);
  let n = 0;
  const num = () => String(++n).padStart(2, '0');
  const hasTour = !!show.tourText || show.venues.length > 0 || show.photos.length > 0;
  const hasShowText = !!(show.lead ?? caption) || show.about.length > 0;
  const videos = [
    ...(show.trailerYoutubeId ? [{ youtubeId: show.trailerYoutubeId, title: show.trailerTitle ?? show.title }] : []),
    ...(show.secondVideo ? [show.secondVideo] : []),
  ];
  const coverPortrait = !!show.cover && show.cover.height > show.cover.width;

  const head = (n: string, label: string, id: string) => (
    <>
      <p style={EYEBROW}>{n}</p>
      <h2 id={id} className="font-[family-name:var(--font-cormorant)] font-light" style={H2}>{label}</h2>
    </>
  );

  const showSection = () => (
    <section aria-labelledby="show" style={SECTION}>
      {head(num(), sp.theShow, 'show')}
      {(show.lead ?? caption) && <p className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1.4rem, 3.2vw, 1.9rem)', lineHeight: 1.3, color: 'var(--color-ink-primary)', maxWidth: '36ch', margin: '0 0 1.8rem' }}>{show.lead ?? caption}</p>}
      {show.about.map((p) => <p key={p} style={BODY}>{p}</p>)}
    </section>
  );

  const songsSection = () => (
    <section aria-labelledby="songs" style={SECTION}>
      {head(num(), lbl('songs', 'Songs'), 'songs')}
      <ol className="show-songs">
        {show.songs!.map((s) => (
          <li key={s.title}>
            <p className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1.25rem, 2.6vw, 1.55rem)', lineHeight: 1.3, color: 'var(--color-ink-primary)', margin: 0 }}>{s.title}</p>
            {s.note && <p style={{ ...BODY, margin: '0.3rem 0 0' }}>{s.note}</p>}
          </li>
        ))}
      </ol>
      {show.songsNote && <p style={{ ...BODY, marginTop: '1.6rem' }}>{show.songsNote}</p>}
    </section>
  );

  const creditsSection = () => (
    <section aria-labelledby="credits" style={SECTION}>
      {head(num(), lbl('credits', 'Credits'), 'credits')}
      <dl className="show-rider">
        {show.credits!.map((c) => (
          <div key={c.role}>
            <dt style={EYEBROW}>{c.role}</dt>
            <dd style={{ ...BODY, margin: '0.35rem 0 0' }}>{c.name}</dd>
          </div>
        ))}
      </dl>
    </section>
  );

  const riderSection = (label: string) => (
    <section aria-labelledby="rider" style={SECTION}>
      {head(num(), label, 'rider')}
      <dl className="show-rider">
        {show.rider.map((r) => (
          <div key={r.label}>
            <dt style={EYEBROW}>{riderLabel[r.label]}</dt>
            <dd style={{ ...BODY, margin: '0.35rem 0 0' }}>{r.value}</dd>
          </div>
        ))}
        {show.audience && (
          <div>
            <dt style={EYEBROW}>{lbl('audience', 'Audience')}</dt>
            <dd style={{ ...BODY, margin: '0.35rem 0 0' }}>{show.audience}</dd>
          </div>
        )}
      </dl>
      {show.riderNote && <p style={{ ...BODY, marginTop: '1.6rem' }}>{show.riderNote}</p>}
      {show.riderFigure && (
        <figure style={{ margin: '1.8rem 0 0', maxWidth: '26rem' }}>
          <Image src={show.riderFigure.src} alt={show.riderFigure.alt} width={show.riderFigure.width} height={show.riderFigure.height} sizes='(max-width: 640px) 90vw, 26rem' style={{ width: '100%', height: 'auto', display: 'block' }} />
          <figcaption style={{ ...EYEBROW, marginTop: '0.6rem' }}>{show.riderFigure.caption}</figcaption>
        </figure>
      )}
    </section>
  );

  const photoGrid = () => (
    <div className={`show-photos show-photos--${Math.min(show.photos.length, 3)}`}>
      {show.photos.map((p) => (
        <Image key={p.src} src={p.src} alt={p.alt} width={p.width ?? 1600} height={p.height ?? 1200} sizes={show.photos.length === 1 ? '(min-width: 948px) 852px, 92vw' : '(min-width: 900px) 280px, 90vw'} loading="lazy" />
      ))}
    </div>
  );

  const photosSection = (label: string) => (
    <section aria-labelledby="photos" style={SECTION}>
      {head(num(), label, 'photos')}
      {photoGrid()}
    </section>
  );

  const videoSection = (label: string) => (
    <section aria-labelledby="watch" style={SECTION}>
      {head(num(), label, 'watch')}
      <div style={{ display: 'grid', gap: '2.4rem' }}>
        {videos.map((v) => (
          <div key={v.youtubeId} style={{ position: 'relative', width: '100%', paddingBottom: '56.25%', borderRadius: '3px', overflow: 'hidden', background: '#000' }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
              title={v.title}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
            />
          </div>
        ))}
      </div>
    </section>
  );

  const quotesSection = () => (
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
  );

  const venueList = () => (
    <ul style={{ listStyle: 'none', margin: '1.6rem 0 2.4rem', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.4rem', fontFamily: 'var(--font-inter)', fontSize: '0.85rem', color: 'var(--color-ink-body)' }}>
      {show.venues.map((v) => <li key={v}>{v}</li>)}
    </ul>
  );

  const tourSection = () => (
    <section aria-labelledby="tour" style={SECTION}>
      {head(num(), sp.onTour, 'tour')}
      {show.tourText && <p style={BODY}>{show.tourText}</p>}
      {show.venues.length > 0 && venueList()}
      {show.photos.length > 0 && photoGrid()}
    </section>
  );

  const performedSection = () => (
    <section aria-labelledby="tour" style={SECTION}>
      {head(num(), lbl('performedAt', 'Performed at'), 'tour')}
      {show.tourText && <p style={BODY}>{show.tourText}</p>}
      {show.venues.length > 0 && venueList()}
    </section>
  );

  const bookSection = () => (
    <section aria-labelledby="booking" style={{ ...SECTION, paddingBottom: '9rem' }}>
      {head(num(), sp.book, 'booking')}
      {show.bookingHeading && <p className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1.4rem, 3.2vw, 1.9rem)', lineHeight: 1.3, margin: '0 0 1rem' }}>{show.bookingHeading}</p>}
      {show.bookingText && <p style={BODY}>{show.bookingText}</p>}
      <p style={{ margin: '1.8rem 0 0', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <a href={bookHref} className="show-cta">{bookLabel}</a>
        <a href={mailto} style={{ fontFamily: 'var(--font-inter)', fontSize: '0.9rem', color: 'var(--color-ink-body)' }}>{show.bookingEmail}</a>
      </p>
    </section>
  );

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: HERO_BANNER_H } as React.CSSProperties}>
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
        <div style={WIDE_BOX}>
          <header style={{ paddingTop: '5.5rem', paddingBottom: '3rem' }}>
            <BackNav href="/stories" label={t.nav.stories} />
            {show.cover && show.cover.src !== show.heroImage && (   /* the hero banner already shows this photo: never repeat it below */
              <Image
                src={show.cover.src}
                alt={show.cover.alt}
                width={show.cover.width}
                height={show.cover.height}
                sizes={`(min-width: 948px) ${coverPortrait ? Math.min(show.cover.width, 600) : Math.min(show.cover.width, 852)}px, 92vw`}
                loading="eager"
                fetchPriority="high"
                className="show-cover"
                style={coverPortrait
                  ? { height: `min(80vh, ${show.cover.height}px)`, width: 'auto', maxWidth: '100%', objectFit: 'contain' }   // portrait: up to 80vh tall, never upscaled
                  : { width: `min(100%, ${show.cover.width}px)`, height: 'auto' }}
              />
            )}
            <HeroTitle>{show.title}</HeroTitle>
            {show.tagline && <p className="body-copy hero-sub" style={{ top: 'calc(min(var(--banner-h), 100svh) - var(--water-h) - 2.5rem)',  maxWidth: '52ch', marginBottom: '1.75rem' }}>{show.tagline}</p>}
            <span className="block" style={{ width: '2rem', height: '1px', background: '#C8922A', marginBottom: '1.75rem' }} />
            {show.byline && show.byline !== 'Erik Sj\u00f8holm' && <p className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: '1.35rem', fontStyle: 'italic', color: 'var(--color-ink-primary)', margin: '0 0 0.9rem' }}>{show.byline}</p>}   {/* shows with more than one performer: everyone, main teller first */}
            {show.kind && <p style={{ ...EYEBROW, marginBottom: show.archive ? '0.4rem' : '1rem' }}>{show.kind}</p>}
            {show.archive && <p style={{ ...EYEBROW, color: '#C8922A', marginBottom: '1rem' }}>{t.ui.stories.notActive}</p>}   {/* DRAFT for Erik: archive show, made but never sold or pushed */}
            {show.intro && <p style={{ ...BODY, fontSize: '1.05rem' }}>{show.intro}</p>}
            {show.facts && <p style={{ ...EYEBROW, letterSpacing: '0.16em', marginBottom: '1.75rem' }}>{show.facts}</p>}
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {show.archive
                ? <p style={{ ...BODY, fontSize: '0.95rem', margin: 0 }}>{sp.notTouring} <a href={`/${locale}/contact`} style={{ color: 'inherit', borderBottom: '1px solid rgba(var(--meta-rgb),0.35)', textDecoration: 'none' }}>{sp.notTouringLink}</a></p>   /* DRAFT for Erik: not bookable, quiet line to contact */
                : <a href="#booking" className="show-cta">{bookLabel}</a>}
              {show.trailerYoutubeId && (
                <a href="#watch" style={{ ...EYEBROW, color: 'var(--color-ink-body)', borderBottom: '1px solid rgba(var(--meta-rgb),0.35)', paddingBottom: '2px', textDecoration: 'none' }}>{sp.watchTrailer}</a>
              )}
            </div>
          {show.photoCredit && <p style={{ ...EYEBROW, fontSize: '0.75rem', letterSpacing: '0.06em', textTransform: 'none', margin: '1.25rem 0 0' }}>{t.ui.photoCredit}: {show.photoCredit}</p>}
          </header>

          {modern ? (
            <>
              {hasShowText && showSection()}
              {!!show.songs?.length && songsSection()}
              {!!show.credits?.length && creditsSection()}
              {(show.rider.length > 0 || !!show.audience) && riderSection(lbl('practical', 'Practical'))}
              {show.photos.length > 0 && photosSection(lbl('photos', 'Photos'))}
              {videos.length > 0 && videoSection(lbl('video', 'Video'))}
              {show.quotes.length > 0 && quotesSection()}
              {(!!show.tourText || show.venues.length > 0) && performedSection()}
              {!show.archive && bookSection()}
            </>
          ) : (
            <>
              {showSection()}
              {videos.length > 0 && videoSection(sp.trailer)}
              {show.quotes.length > 0 && quotesSection()}
              {hasTour && tourSection()}
              {show.rider.length > 0 && riderSection(sp.rider)}
              {bookSection()}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
