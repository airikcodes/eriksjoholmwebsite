import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BackNav from '@/components/BackNav';
import CartButton from '@/components/CartButton';
import AddToCart from '@/components/AddToCart';
import ProductGallery from '@/components/ProductGallery';
import { getProducts, getProduct } from '@/lib/fourthwall';
import { hasLocale } from '@/lib/dictionaries';
import { WIDE_BOX } from '@/lib/layout';

export const revalidate = 3600;

const LOCALES = ['en', 'de', 'es', 'sv', 'fi', 'it', 'fr', 'pt'];

export async function generateStaticParams() {
  const products = await getProducts();
  return LOCALES.flatMap((locale) =>
    products.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};

  const title = `${product.name} — Erik Sjøholm`;
  const image = product.images[0]?.url ?? '/images/portrait.jpg';

  return {
    title,
    description: product.description || `${product.name} from the Erik Sjøholm shop.`,
    alternates: { canonical: `https://eriksjoholm.com/shop/${slug}` },
    openGraph: {
      title,
      description: product.description || title,
      url: `https://eriksjoholm.com/shop/${slug}`,
      images: [{ url: image, alt: product.name }],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, images: [image] },
  };
}

function fmt(value: number, currency: string): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();

  const product = await getProduct(slug);
  if (!product) notFound();

  const lowestPrice = product.variants.reduce(
    (min, v) => (v.unitPrice.value < min.value ? v.unitPrice : min),
    product.variants[0]?.unitPrice ?? { value: 0, currency: 'USD' }
  );

  return (
    <main className="min-h-screen" style={{ background: 'var(--page-solid)', color: 'var(--color-ink-primary)' }}>

      {/* Fixed background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <div style={{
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

          {/* Back to shop listing */}
          <div style={{ paddingTop: '5.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <BackNav href="/shop" label="Shop" />
            <CartButton />
          </div>

          <div style={{
            paddingTop: '2rem',
            paddingBottom: '9rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem 4rem',
            alignItems: 'start',
          }}>

            {/* ── Images ── */}
            <ProductGallery images={product.images} alt={product.name} />

            {/* ── Details ── */}
            <div>
              <h1
                className="font-[family-name:var(--font-cormorant)] font-light"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3rem)',
                  color: 'var(--color-ink-primary)',
                  letterSpacing: '0.02em',
                  lineHeight: 1.05,
                  marginBottom: '0.75rem',
                }}
              >
                {product.name}
              </h1>

              <p style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '1rem',
                color: 'var(--accent-ink)',
                marginBottom: '2rem',
                letterSpacing: '0.02em',
              }}>
                {fmt(lowestPrice.value, lowestPrice.currency)}
              </p>

              {product.description && (
                <p style={{
                  fontFamily: 'var(--font-inter)',
                  fontSize: '1rem',
                  color: 'var(--color-ink-body)',
                  lineHeight: 1.85,
                  marginBottom: '2.5rem',
                  maxWidth: '42ch',
                }}>
                  {product.description}
                </p>
              )}

              <AddToCart variants={product.variants} />
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
