import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import KeepInTouch from '@/components/KeepInTouch';
import ShowWindow from '@/components/ShowWindow';
import { SHOW_PAGE_SLUGS } from '@/data/shows';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { WIDE_BOX } from '@/lib/layout';
import PageBanner from '@/components/PageBanner';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'stories', { canonical: 'https://eriksjoholm.com/stories' });
}

export default async function StoriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);
  const b = t.book;

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: '0px' } as React.CSSProperties}>
      <div className="relative" style={{ zIndex: 1 }}>
        <div style={WIDE_BOX}>
          <PageBanner narrow image="/images/stories/whistler/cover.jpg" position="50% 35%" title={t.nav.stories} />

          <div className="bk-shows">
            <ShowWindow
              texts={{ glenn: b.glennText, fox: b.foxText, myths: b.mythsText, donkey: b.donkeyText, whistler: b.whistlerText, onlyyou: b.onlyYouText, freedombird: b.freedombirdText, luck: b.luckText, silaba: b.silabaText }}
              allLabel={b.showsAll}
              lessLabel={b.showsLess}
              pickHref={`/${locale}/contact#book`}
              showHrefs={Object.fromEntries(SHOW_PAGE_SLUGS.map((id) => [id, `/${locale}/stories/${id}`]))}
              startOpen
            />
          </div>

          <div style={{ borderTop: '1px solid rgba(var(--fg-rgb),0.07)', paddingTop: '5rem', paddingBottom: '5rem' }}>
            <KeepInTouch variant="works" locale={locale} />
          </div>

          {/* Songs of the Seasons (concert series) removed from this page for now; belongs on the Concerts page. Copy stays in dictionaries (live.concertSeries). */}
          <NextPage current="stories" locale={locale} nav={t.nav} />
        </div>
      </div>
    </main>
  );
}
