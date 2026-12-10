import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import NoteCard from '@/components/NoteCard';
import BeehiivForm from '@/components/BeehiivForm';
import { getNotes } from '@/lib/notes';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { PROSE_BOX } from '@/lib/layout';
import PageBanner from '@/components/PageBanner';

export const revalidate = false; // static — revalidated only on redeploy

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'notes', { canonical: 'https://eriksjoholm.com/notes', twitter: true });
}

export default async function NotesIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const n = t.notes;

  const notes = await getNotes(locale);

  return (
    <main className="min-h-screen jx" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: '0px' } as React.CSSProperties}>


      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>

          {/* ── Hero ── */}
          <PageBanner image="/images/notes/notes-banner-colour.jpg" position="50% 52%" title={n.title} sub={n.description} />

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

          {/* ── Mailing list: "Stay in touch" (moved here from the Contact page, 2026-12-07) ── */}
          <section id="mailing-list" style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '2rem', paddingBottom: '9rem' }}>
            <div className="mail-form" style={{ marginLeft: 0 }}>
              <BeehiivForm subscribeLabel={t.form.subscribe} successMsg={t.form.success} errorMsg={t.form.error} consent={t.form.consentOne} />
            </div>
          </section>



          <NextPage current="notes" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
