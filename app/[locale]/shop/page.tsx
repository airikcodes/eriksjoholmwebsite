import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { notFound } from 'next/navigation';
import NextPage from '@/components/NextPage';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/fourthwall';
import { getDictionary, hasLocale } from '@/lib/dictionaries';
import { PROSE_BOX } from '@/lib/layout';
import CartButton from '@/components/CartButton';
import PageBanner from '@/components/PageBanner';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMeta(locale, 'shop', { canonical: 'https://eriksjoholm.com/shop' });
}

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
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)', ['--banner-h' as string]: '0px' } as React.CSSProperties}>


      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>

          {/* ── Hero ── */}
          <PageBanner aside={<CartButton />} image="/images/banners/shop.jpg" title={t.nav.shop} sub={t.ui.shop.sub} />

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
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '2.5rem 1.5rem',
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
