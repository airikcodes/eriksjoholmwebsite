import Link from 'next/link';
import { cookies, headers } from 'next/headers';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { DEFAULT_LOCALE } from '@/lib/locales';

/* 404 in the visitor's language: URL language (x-locale, set by proxy.ts) first, then the NEXT_LOCALE cookie. Texts: dictionaries ui.notFound. */
export default async function NotFound() {
  const h = await headers();
  const c = await cookies();
  const fromUrl = h.get('x-locale') ?? '';
  const fromCookie = c.get('NEXT_LOCALE')?.value ?? '';
  const locale = hasLocale(fromUrl) ? fromUrl : hasLocale(fromCookie) ? fromCookie : DEFAULT_LOCALE;
  const t = await getDictionary(locale);
  const home = locale === DEFAULT_LOCALE ? '/' : `/${locale}`;
  return (
    <main style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', padding: '2rem', textAlign: 'center', background: 'var(--page-solid)', color: 'var(--color-ink-primary)' }}>
      <h1 className="font-[family-name:var(--font-cormorant)] font-light" style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', lineHeight: 1.15 }}>{t.ui.notFound.title}</h1>
      <Link href={home} style={{ fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent-ink)', borderBottom: '1px solid var(--accent-ink)', paddingBottom: '2px' }}>{t.ui.notFound.back}</Link>
    </main>
  );
}
