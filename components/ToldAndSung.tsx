import type { ReactNode } from "react";
import { type BookCopy } from "@/components/BookingForm";

// Home sections after the hero: the concierge (passed in as `listen`).
// 2026-12-07: the live-photo carousel moved to the About page and the booking sheet ("Let's plan your event") to the Contact page
// (app/[locale]/about/page.tsx, app/[locale]/contact/page.tsx); components/LiveCarousel.tsx and components/BookingConversation.tsx are unchanged.

export type BookDict = BookCopy & { showsHeading: string; showsAll: string; showsLess: string; carouselLabel: string; carouselPrev: string; carouselNext: string; carouselDot: string; donkeyText: string; whistlerText: string; onlyYouText: string; freedombirdText: string; luckText: string; glennText: string; eyebrow: string; heading: string; chips: string[] };

export default function ToldAndSung({ listen }: { listen?: ReactNode }) {
  return (
    <div className="ts-wrap">
      {listen}
    </div>
  );
}
