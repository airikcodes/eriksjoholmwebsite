import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/fourthwall';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { WIDE_BOX, HERO_BANNER_H } from '@/lib/layout';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Shop — Erik Sjøholm',
  description: 'Carry something of it. A tote bag from Erik Sjøholm.',
  alternates: { canonical: 'https://eriksjoholm.com/shop' },
  openGraph: {
    title: 'Shop — Erik Sjøholm',
    description: 'Carry something of it.',
    url: 'https://eriksjoholm.com/shop',
    images: [{ url: '/images/portrait.jpg', width: 800, height: 800, alt: 'Erik Sjøholm' }],
    type: 'website',
  },
};

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);

  const products = await getProducts();
  const available = products.filter((p) => p.state.type === 'AVAILABLE');

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: HERO_BANNER_H } as React.CSSProperties}>

      {/* Fixed background */}
      <link rel="preload" as="image" href="/images/banners/shop.jpg" fetchPriority="high" />
      <div className="page-photo-wrap" style={{ position: "fixed", inset: 0, zIndex: 0 }}>
        <div className="page-photo" style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/banners/shop.jpg)',
          backgroundSize: 'cover', backgroundPosition: "50% 50%",
          opacity: 'calc(0.05 * var(--ghost-k))',
          filter: 'var(--ghost-filter)',
          mixBlendMode: 'var(--ghost-blend)' as React.CSSProperties['mixBlendMode'],
        }} />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <div style={WIDE_BOX}>

          {/* ── Hero ── */}
          <div style={{ paddingTop: '5.5rem', paddingBottom: '1rem' }}>
            <h1
              className="font-[family-name:var(--font-cormorant)] font-light hero-title"
              style={{ top: 'calc(min(var(--banner-h), 100svh) - var(--water-h) - 3.25rem)', 
                fontSize: 'clamp(2.8rem, 8vw, 5rem)',
                color: 'var(--color-ink-primary)',
                letterSpacing: '0.02em',
                lineHeight: 0.95,
                marginBottom: '1.5rem',
              }}
            >
              {t.nav.shop}
            </h1>
            <p className="hero-sub" style={{ top: 'calc(min(var(--banner-h), 100svh) - var(--water-h) - 2.5rem)' }}>Carry something of it. Merch and prints.</p>
          </div>

          {/* ── Product grid ── */}
          <div style={{ paddingTop: '2rem', paddingBottom: '9rem' }}>
            {available.length === 0 ? (
              <p style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '1rem',
                color: 'var(--color-ink-body)',
              }}>
                Nothing here yet — check back soon.
              </p>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '3rem 2.5rem',
              }}>
                {available.map((product) => (
                  <ProductCard key={product.id} product={product} locale={locale} />
                ))}
              </div>
            )}
          </div>

          <NextPage current="shop" locale={locale} nav={t.nav} />

        </div>
      </div>
    </main>
  );
}
