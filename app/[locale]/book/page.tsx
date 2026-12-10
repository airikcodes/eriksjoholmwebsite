import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";
import { PROSE_BOX } from '@/lib/layout';
import PageBanner from '@/components/PageBanner';
import BookingConversation from '@/components/BookingConversation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getDictionary(hasLocale(locale) ? locale : "en");
  return { title: `${t.ui.booking.pageTitle} — Erik Sjøholm`, alternates: { canonical: "https://eriksjoholm.com/book" } };
}

/* Book: one multi-purpose request (a moment, a storytelling show, a custom song, a sync licence). Moved here from the bottom of the landing page, 2026-12-07. */
export default async function BookPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const t = await getDictionary(locale);

  return (
    <main className="min-h-screen" style={{ background: "var(--page-solid)", color: "var(--color-ink-primary)", ['--banner-h' as string]: '0px' } as React.CSSProperties}>
      <div className="relative" style={{ zIndex: 1 }}>
        <div style={PROSE_BOX}>
          <PageBanner image="/images/banners/contact.jpg" title={t.ui.booking.pageTitle} />
          <div className="ts-wrap contact-book" style={{ paddingBottom: "6rem" }}>
            <style>{`.contact-book .ts-book { background: transparent; padding-left: 0; padding-right: 0; } .contact-book .concierge-heading { color: var(--color-ink-primary); text-shadow: none; } .contact-book .concierge-input { background: #fff; color: #1C1A17; border-color: rgba(110,83,22,0.35); } .contact-book .concierge-input:focus { background: #fff; border-color: #6E5316; } .contact-book .concierge-input::placeholder { color: rgba(28,26,23,0.55); }`}</style>
            <section id="book" aria-labelledby="shows-heading" className="ts-section ts-book">
              <div className="ts-inner ts-book-inner">
                <BookingConversation c={t.book} heading={t.ui.booking.landingHeading} />
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
