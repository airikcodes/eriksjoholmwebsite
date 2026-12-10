import type { Metadata } from "next";
import { pageMeta } from '@/lib/page-meta';
import { notFound } from "next/navigation";
import NextPage from '@/components/NextPage';
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { PROSE_BOX } from '@/lib/layout';
import PageBanner from '@/components/PageBanner';
import CopyEmail from '@/components/CopyEmail';
import { CUSTOM_SONGS_PLAYLIST_URL } from '@/data/customSongs';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'contact', { canonical: 'https://eriksjoholm.com/contact', twitter: true });
}

const EMAIL = 'erik@eriksjoholm.com';
const PHONE = '+41 77 289 54 42';
const PHONE_TEL = '+41772895442';
type Offers = { intro: string; copy: string; copied: string; write: string; seeConcerts: string; seeStories: string; hearExamples?: string; items: { id: string; title: string; body: string; ask: string; subject: string }[] };

const social = [
  { label: "Instagram", href: "https://www.instagram.com/eriksjoholmofficial",        hover: "hover:text-[color:var(--color-ink-primary)]" },
  { label: "Facebook",  href: "https://facebook.com/eriksjoholmffofficial/",           hover: "hover:text-[#1877F2]" },
  { label: "YouTube",   href: "https://www.youtube.com/eriksjoholmofficial",           hover: "hover:text-[#FF0000]" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/eriksjoholmofficial1717/",  hover: "hover:text-[#0A66C2]" },
  { label: "Spotify",   href: "https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp", hover: "hover:text-[#1DB954]" },
  { label: "Tidal",     href: "https://tidal.com/artist/47687355",                    hover: "hover:text-[#00FFFF]" },
];

export default async function Contact({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const c = t.contact;
  // 2026-12-10: English first; the other languages fall back to it until translated
  const en = await getDictionary('en');
  const o = ((c as unknown as { offers?: Offers }).offers ?? (en.contact as unknown as { offers: Offers }).offers);

  return (
    <main className="min-h-screen jx" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)", ['--banner-h' as string]: '0px' } as React.CSSProperties}>


      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>

          {/* ── Hero ── */}
          <PageBanner image="/images/banners/contact.jpg" position="64% 50%" /* 2026-12-09 QA: on the 4:5 phone crop his face sat at the right edge; this keeps him inside the frame */ title={t.nav.contact} sub={<>{o.intro}</>} />

          {/* ── 2026-12-10: no form. Email, phone and the four offers as one plain list; each row opens the visitor's own mail app with the subject set ── */}
          <div className="contact-offers">
            <style>{`
.page-banner-head p{text-align:left !important;hyphens:manual !important}.contact-offers{padding:1.5rem 0 4rem}
.contact-offers .co-direct{display:flex;flex-direction:column;align-items:flex-start;gap:.9rem;margin:0 0 2.5rem}.contact-offers .co-row{display:flex;flex-wrap:wrap;align-items:baseline;gap:.5rem 1.25rem}
.contact-offers .co-direct a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.contact-offers .copy-email{all:unset;cursor:pointer;font:500 12px/1 var(--font-inter),system-ui,sans-serif;letter-spacing:.2px;text-transform:uppercase;color:rgba(0,0,0,.5);border-bottom:1px solid rgba(0,0,0,.3);padding-bottom:2px}
.contact-offers .copy-email:hover{color:#000}
.contact-offers ul{list-style:none;margin:0;padding:0;border-top:1px solid rgba(0,0,0,.12)}
.contact-offers li{padding:1.5rem 0;border-bottom:1px solid rgba(0,0,0,.12)}
.contact-offers li h2{margin:0 0 .35rem;font-family:var(--font-inter),system-ui,sans-serif;font-weight:700;font-size:1.1rem;line-height:1.35;letter-spacing:0;text-transform:none}.contact-offers li p{hyphenate-limit-chars:8 4 4}
.contact-offers li p{margin:0 0 .6rem}
.contact-offers .co-links{display:flex;flex-wrap:wrap;gap:.4rem 1.5rem}
.contact-offers .co-links a{color:inherit;text-decoration:underline;text-underline-offset:3px;font-weight:600}
`}</style>
            <p className="co-direct">
              <span className="co-row"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><CopyEmail text={EMAIL} copy={o.copy} copied={o.copied} /></span>
              <a href={`tel:${PHONE_TEL}`}>{PHONE}</a>
            </p>
            <ul>
              {o.items.map((it: { id: string; title: string; body: string; ask: string; subject: string; more?: string }) => (
                <li key={it.id} id={it.id === 'concert' ? 'book' : it.id === 'song' ? 'custom-song' : it.id === 'sync' ? 'sync-license' : undefined}>
                  <h2>{it.title}</h2>
                  <p>{it.body}</p>
                  <p className="co-links">
                    {it.id === 'song' && <a href={CUSTOM_SONGS_PLAYLIST_URL} target="_blank" rel="noopener noreferrer">{o.hearExamples ?? 'Hear examples'}</a>}
                    {it.id === 'sync' && <a href="https://sync.eriksjoholm.com">{t.songs.sync.cta}</a>}
                    {it.id === 'concert' && <a href={locale === 'en' ? '/concerts' : `/${locale}/concerts`}>{o.seeConcerts}</a>}
                    {it.id === 'story' && <a href={locale === 'en' ? '/stories' : `/${locale}/stories`}>{o.seeStories}</a>}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* The mailing list ("Stay in touch") now lives on the News page (/notes#mailing-list), 2026-12-07. */}

          {/* ── For professionals + Elsewhere: one quiet line each ── */}
          <div style={{ borderTop: "1px solid rgba(var(--fg-rgb),0.07)", paddingTop: "2.5rem", paddingBottom: "9rem", display: "grid", gap: "1rem" }}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6">
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "var(--color-ink-meta)", margin: 0, minWidth: "11rem" }}>{c.forProfessionals}</p>
              <a href="https://portfolio.eriksjoholm.com" target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--color-ink-primary)] transition-colors duration-200" style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.5rem 0", display: "inline-block" }}>{c.portfolioLink}</a>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-6">
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem", letterSpacing: "0.35em", textTransform: "uppercase", color: "var(--color-ink-meta)", margin: 0, minWidth: "11rem" }}>{c.elsewhere}</p>
              <div className="flex flex-wrap gap-x-6">
                {social.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--color-ink-primary)] transition-colors duration-200" style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", color: "var(--color-ink-body)", letterSpacing: "0.03em", padding: "0.5rem 0", display: "inline-block" }}>{label}</a>
                ))}
              </div>
            </div>
          </div>

          <NextPage current="contact" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
