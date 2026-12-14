import HeroLanguages from '@/components/HeroLanguages';
import InnerLangBox from '@/components/InnerLangBox';
import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import TopBar from '@/components/TopBar';
import InnerHero from '@/components/InnerHero';
import { getDictionary } from '@/lib/dictionaries';
import { UIProvider } from '@/components/UIProvider';
import NavTracker from '@/components/NavTracker';
import SpotifyDock from '@/components/SpotifyDock';

const locales = ['en', 'de', 'es', 'sv', 'fi', 'it', 'fr', 'pt'];

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();

  const t = await getDictionary(locale as Parameters<typeof getDictionary>[0]);
  // Songs, Concerts and Storytelling left the index (2026-12-07): they live on the landing page; custom songs and licensing moved to /contact. The pages themselves still exist.
  const navItems = [
    { label: t.nav.about,   href: '/about'   },
    { label: t.nav.live,    href: '/live'    },
    { label: t.nav.notes,   href: '/notes'   },
    { label: t.nav.shop,    href: '/shop'    },
    { label: t.nav.contact, href: '/contact' },
  ];

  // Campaign landing pages (/listen) stand alone: no menu, language box or Spotify dock, so the ad visitor has one thing to do.
  const pathname = (await headers()).get('x-pathname') ?? '';
  if (/^\/(?:[a-z]{2}\/)?listen\/?$/.test(pathname)) {
    return <UIProvider ui={t.ui}>{children}</UIProvider>;
  }

  return (
    <UIProvider ui={t.ui}>
      {/* Inner pages: Inter for everything (the serif variable is pointed at Inter inside <main>; the landing page keeps its serif). Erik, 2026-12-07 */}
      <style>{`html:not([data-home]){--radius-s:0px;--radius-m:0px}html:not([data-home]) main{--font-cormorant:var(--font-inter)}html:not([data-home]) main .font-light{font-weight:400}.ink-btn{transition:background .2s,color .2s}.ink-btn:hover{background:#111;color:#fff !important}html:not([data-home]) main .mail-form{margin-left:0 !important;margin-right:auto !important}html:not([data-home]) main .mail-form{max-width:none !important;width:100%}html:not([data-home]) main .mail-form form{flex-direction:row !important;flex-wrap:wrap;align-items:stretch !important;gap:.75rem !important}html:not([data-home]) main .mail-form form input:not([type=checkbox]){flex:1 1 220px !important;width:auto;border-radius:0 !important}html:not([data-home]) main .mail-form form input[type=checkbox]{flex:none !important;width:1rem !important;height:1rem;border-radius:0 !important}html:not([data-home]) main .mail-form form button{border-radius:0 !important}html:not([data-home]) main .mail-form form button{align-self:stretch !important;padding-left:1.6rem !important;padding-right:1.6rem !important}html:not([data-home]) main .mail-form > p{text-align:left}`}</style>
      <NavTracker />
      <TopBar navItems={navItems} />
      <HeroLanguages />   {/* top-left language selector: always on the landing page, on other pages only while the index is open */}
      <InnerHero labels={{ songs: t.concierge.tabSongs, concerts: t.concierge.tabMoments, stories: t.concierge.tabStories, info: t.concierge.tabInfo, tabsLabel: t.concierge.tabsLabel, tagline: t.ui.tagline }} />   {/* inner pages: hero + sticky bar above the page (2026-12-10) */}
      {children}
      <InnerLangBox />
      <SpotifyDock />   {/* Spotify bar, bottom-left toggle (2026-12-09, staging only) */}
    </UIProvider>
  );
}
