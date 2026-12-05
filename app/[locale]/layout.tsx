import { notFound } from 'next/navigation';
import TopBar from '@/components/TopBar';
import { getDictionary } from '@/lib/dictionaries';
import { UIProvider } from '@/components/UIProvider';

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
  const navItems = [
    { label: t.nav.about,   href: '/about'   },
    { label: t.nav.songs,   href: '/songs'   },   // the Songs page shows its three offers itself (no sub-entries here)
    { label: t.nav.concerts, href: '/concerts' },
    { label: t.nav.stories, href: '/stories' },
    { label: t.nav.live,    href: '/live'    },
    { label: t.nav.notes,   href: '/notes'   },
    { label: t.nav.shop,    href: '/shop'    },
    { label: t.nav.contact, href: '/contact' },
  ];

  return (
    <UIProvider ui={t.ui}>
      <TopBar navItems={navItems} />
      {children}
    </UIProvider>
  );
}
