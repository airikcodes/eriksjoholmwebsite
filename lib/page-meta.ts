import 'server-only';
import type { Metadata } from 'next';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { DEFAULT_LOCALE } from '@/lib/locales';

/* Page <title>, description and social previews in the visitor's language.
   Texts: dictionaries <locale>.json -> ui.meta.<page>.long (page description) / .short (social preview); the title is "<menu name> — Erik Sjøholm". */
type PageKey = 'about' | 'songs' | 'concerts' | 'stories' | 'live' | 'notes' | 'shop' | 'contact' | 'sync';

export async function pageMeta(
  locale: string,
  key: PageKey,
  o: { canonical: string; ogType?: 'website' | 'profile'; twitter?: boolean; image?: { url: string; width: number; height: number; alt: string } },
): Promise<Metadata> {
  const t = await getDictionary(hasLocale(locale) ? locale : DEFAULT_LOCALE);
  const name = key === 'sync' ? t.home.footer.syncLicensing : t.nav[key];
  const title = `${name} — Erik Sjøholm`;
  const m = t.ui.meta[key];
  const image = o.image ?? { url: '/images/portrait.jpg', width: 800, height: 800, alt: 'Erik Sjøholm' };
  return {
    title,
    description: m.long,
    alternates: { canonical: o.canonical },
    openGraph: { title, description: m.short, url: o.canonical, images: [image], type: o.ogType ?? 'website' },
    ...(o.twitter ? { twitter: { card: 'summary_large_image', title, description: m.short, images: [image.url] } } : {}),
  };
}

/** Home page: same idea, with the site name as title. */
export async function homeMeta(locale: string): Promise<Metadata> {
  const t = await getDictionary(hasLocale(locale) ? locale : DEFAULT_LOCALE);
  const m = t.ui.meta.home;
  const image = { url: '/images/portrait.jpg', width: 800, height: 800, alt: 'Erik Sjøholm' };
  return {
    title: 'ERIK SJØHOLM',
    description: m.long,
    alternates: { canonical: 'https://eriksjoholm.com' },
    openGraph: { title: 'Erik Sjøholm', description: m.short, url: 'https://eriksjoholm.com', images: [image], type: 'website' },
    twitter: { card: 'summary_large_image', title: 'Erik Sjøholm', description: m.short, images: [image.url] },
  };
}
