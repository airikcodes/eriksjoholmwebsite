import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BackNav from '@/components/BackNav';
import PageBanner from '@/components/PageBanner';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { PROSE_BOX, WIDE_BOX } from '@/lib/layout';
import { CONCERT_CONCEPTS, CONCERT_DOORS, CONCERT_MOMENTS } from '@/data/concertFormats';

/* The three doors of the Moments tab: For you (ceremonies + private concerts), For companies, On stage.
   Each card inside opens app/[locale]/concerts/[id]. Texts: dictionaries ui.concerts.doors / groups, DRAFT for Erik. */

const LOCALES = ['en', 'de', 'es', 'sv', 'fi', 'it', 'fr', 'pt'];

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => CONCERT_DOORS.map((d) => ({ locale, door: d.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; door: string }> }): Promise<Metadata> {
  const { locale, door } = await params;
  if (!hasLocale(locale)) return {};
  const t = await getDictionary(locale);
  const d = (t.ui.concerts as unknown as { doors: Record<string, { name: string; text: string }> }).doors[door];
  return d ? { title: `${d.name} — Erik Sjøholm`, description: d.text } : {};
}

const CSS = `
.dc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2.4rem 1.2rem;padding:.5rem 0 1rem}
.dc-card{position:relative;display:block;aspect-ratio:4/5;overflow:hidden;border-radius:3px;background:#16130f;color:#fff;box-shadow:0 10px 26px rgba(0,0,0,.28);transition:transform 280ms ease,box-shadow 280ms ease}
.dc-card:hover,.dc-card:focus-visible{transform:translateY(-6px);box-shadow:0 18px 36px rgba(0,0,0,.4);outline:none}
.dc-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.dc-card::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.72) 0%,rgba(0,0,0,0) 55%);pointer-events:none}
.dc-card[data-nophoto="1"]{background:radial-gradient(ellipse at 50% 35%,#2a2318 0%,#16130f 72%)}
.dc-name{position:absolute;left:.7rem;right:.7rem;bottom:.65rem;z-index:1;font-family:var(--font-cormorant),Georgia,serif;font-weight:500;font-size:clamp(1.1rem,1.7vw,1.45rem);line-height:1.12;text-shadow:0 1px 8px rgba(0,0,0,.5)}
@media (max-width:560px){.dc-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:1.6rem 1rem}}
@media (prefers-reduced-motion:reduce){.dc-card{transition:none}}
`;
const EYEBROW: React.CSSProperties = { fontFamily: 'var(--font-inter)', fontSize: '0.72rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--color-ink-body)', margin: '0 0 0.4rem' };
const BODY: React.CSSProperties = { fontFamily: 'var(--font-inter)', fontSize: '1.05rem', lineHeight: 1.85, color: 'var(--color-ink-body)', margin: '0 0 1.1rem', maxWidth: '58ch' };
const BTN: React.CSSProperties = { display: 'inline-block', fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#111', border: '1px solid #111', padding: '0.95rem 2rem' };

export default async function DoorPage({ params }: { params: Promise<{ locale: string; door: string }> }) {
  const { locale, door } = await params;
  if (!hasLocale(locale)) notFound();
  const def = CONCERT_DOORS.find((d) => d.id === door);
  if (!def) notFound();
  const t = await getDictionary(locale);
  const ui = t.ui.concerts as unknown as {
    doors: Record<string, { name: string; text: string; how?: string; write?: string; more?: string }>;
    groups: Record<string, { name: string; text: string }>;
    moments: Record<string, { name: string }>; concepts: Record<string, { name: string }>;
  };
  const d = ui.doors[door];
  const cardOf = (id: string) => {
    const m = CONCERT_MOMENTS.find((x) => x.id === id);
    const c = CONCERT_CONCEPTS.find((x) => x.id === id);
    const item = m ?? c;
    return item ? { id, name: (m ? ui.moments[id]?.name : ui.concepts[id]?.name) ?? id, photo: item.photo } : null;
  };
  const contactHref = `/${locale}/contact?concept=company#book-concert`;

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: '0px' } as React.CSSProperties}>
      <style>{CSS}</style>
      <div className="relative" style={{ zIndex: 1 }}>
        <div style={WIDE_BOX}>
          <PageBanner narrow image={def.photo?.src ?? '/videos/concerts-banner-poster-v3.jpg'} position={def.photo?.pos ?? '50% 40%'} alt={def.photo?.alt ?? ''} title={d.name} sub={d.text} />
          <div style={PROSE_BOX}><BackNav href="/#concerts" fixed label={t.nav.concerts} /></div>

          {door === 'company' && (
            <section style={{ padding: '1rem 0 6rem' }}>
              {d.how && <p style={BODY}>{d.how}</p>}
              <p style={{ margin: '1.6rem 0 0' }}><Link href={contactHref} style={BTN}>{d.write}</Link></p>
            </section>
          )}

          {def.groups.map((g) => {
            const cards = g.ids.map(cardOf).filter(Boolean) as NonNullable<ReturnType<typeof cardOf>>[];
            const grp = ui.groups[g.id];
            return (
              <section key={g.id} style={{ padding: '1.5rem 0 2.5rem' }}>
                {grp && <><p style={EYEBROW}>{grp.name}</p><p style={{ ...BODY, margin: '0 0 1.2rem' }}>{grp.text}</p></>}
                <div className="dc-grid">
                  {cards.map((x) => (
                    <Link key={x.id} href={`/${locale}/concerts/${x.id}`} className="dc-card" data-nophoto={x.photo ? '0' : '1'}>
                      {x.photo ? <img src={x.photo.src} alt={x.photo.alt} loading="lazy" style={{ objectPosition: x.photo.pos }} /> : null}
                      <span className="dc-name">{x.name}</span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}

          {door === 'stage' && d.more && (
            <section style={{ padding: '0.5rem 0 6rem' }}>
              <p style={{ margin: 0 }}><Link href={`/${locale}/live`} style={BTN}>{d.more}</Link></p>
            </section>
          )}
          <div style={{ height: '4rem' }} />
        </div>
      </div>
    </main>
  );
}
