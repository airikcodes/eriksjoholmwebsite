import { notFound, redirect } from 'next/navigation';
import { hasLocale } from '@/lib/dictionaries';

// /works was split into /songs and /stories (Erik, 2026-12-04). Release pages stay at /works/[slug].
export default async function WorksRedirect({
  params,
  searchParams,
}: {
  params:       Promise<{ locale: string }>;
  searchParams: Promise<{ type?: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const { type } = await searchParams;
  if (type === 'storytelling' || type === 'stories') redirect(`/${locale}/stories`);
  redirect(`/${locale}/songs${type ? `?type=${encodeURIComponent(type)}` : ''}`);
}
