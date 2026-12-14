import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { cookies, headers } from "next/headers";
import PersistentBackground from "@/components/PersistentBackground";
import GradientBlur from "@/components/GradientBlur";
import BottomBlur from "@/components/BottomBlur";
import SmoothScroll from "@/components/SmoothScroll";
import ThemeController from "@/components/ThemeController";
import SunOrb from "@/components/SunOrb";
import { SHOW_TONE_TOGGLE } from "@/lib/tone-flag";
import WaterReflection from "@/components/WaterReflection";
import ConsentPixel from "@/components/ConsentPixel";
import { Analytics } from "@vercel/analytics/next";
import { THEME_SCRIPT } from "@/lib/theme-script";
import { SUN_VISIBILITY_SCRIPT } from "@/lib/sun-visibility-script";
import "./globals.css";

const validLocales = ['en', 'de', 'es', 'sv', 'fi', 'it', 'fr', 'pt'];

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // enables env(safe-area-inset-*) on iOS
};

export const metadata: Metadata = {
  metadataBase: new URL("https://eriksjoholm.com"),
  title: "ERIK SJØHOLM",
  description:
    "Singer-songwriter and storyteller from Ostrobothnia, Finland, based in Luzern, Switzerland. Songs built from real moments, lived quietly and felt deeply.",
  openGraph: {
    title: "Erik Sjøholm",
    description:
      "Singer-songwriter and storyteller from Finland, based in Luzern, Switzerland.",
    url: "https://eriksjoholm.com",
    siteName: "Erik Sjøholm",
    images: [{ url: "/images/portrait.jpg", width: 800, height: 800, alt: "Erik Sjøholm" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erik Sjøholm",
    description:
      "Singer-songwriter and storyteller from Finland, based in Luzern, Switzerland.",
    images: ["/images/portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const cookieStore  = await cookies();
  const headersList  = await headers();
  // The URL's language wins (set by proxy.ts); the cookie is only a fallback (e.g. subdomain rewrites).
  const pathLocale   = headersList.get('x-locale') ?? '';
  const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value ?? 'en';
  const lang         = validLocales.includes(pathLocale) ? pathLocale : validLocales.includes(cookieLocale) ? cookieLocale : 'en';
  const host         = headersList.get('host') ?? '';
  const standalone   = /^\/(?:[a-z]{2}\/)?listen\/?$/.test(headersList.get('x-pathname') ?? '');   // campaign landing page: no background effects

  return (
    <html lang={lang} className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>
        {/* Theme bootstrap — sets data-theme / data-home before first paint (opt-in via ?theme=) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {/* Sun/moon visibility bootstrap — phones with no stored choice start hidden, before first paint */}
        <script dangerouslySetInnerHTML={{ __html: SUN_VISIBILITY_SCRIPT }} />
        <ThemeController />
        {/* Preload first background video on desktop so it's ready the moment JS enables video mode */}
        <link rel="preload" as="video" href="/videos/glenn/glenn-04.mp4" type="video/mp4" media="(min-width: 768px)" />
        <SmoothScroll />
        {!standalone && <PersistentBackground host={host} />}
        {!standalone && <WaterReflection />}
        {/* Sun/moon orb + hide toggle: off while SHOW_TONE_TOGGLE is false (lib/tone-flag.ts); set it to true to bring the sun back. */}
        {SHOW_TONE_TOGGLE && <SunOrb />}   {/* after the water so its reflection paints above the mirror */}
        {!standalone && <GradientBlur />}
        {!standalone && <BottomBlur />}   {/* home page, BOTTOM_MODE "blur" (lib/bottom-mode.ts): the soft progressive blur that replaces the water band */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://eriksjoholm.com/#website",
                  name: "Erik Sjøholm",
                  url: "https://eriksjoholm.com",
                },
                {
                  "@type": ["Person", "MusicGroup"],
                  "@id": "https://eriksjoholm.com/#artist",
                  name: "Erik Sjøholm",
                  alternateName: "Erik Sjoholm",
                  url: "https://eriksjoholm.com",
                  image: {
                    "@type": "ImageObject",
                    url: "https://eriksjoholm.com/images/portrait.jpg",
                  },
                  description:
                    "Singer-songwriter and storyteller from Ostrobothnia, Finland, based in Luzern, Switzerland.",
                  genre: ["Folk", "Singer-Songwriter", "Indie Folk"],
                  sameAs: [
                    "https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp",
                    "https://tidal.com/artist/47687355",
                    "https://www.instagram.com/eriksjoholmofficial",
                    "https://facebook.com/eriksjoholmffofficial/",
                    "https://www.youtube.com/eriksjoholmofficial",
                    "https://www.linkedin.com/in/eriksjoholmofficial1717/",
                  ],
                },
              ],
            }),
          }}
        />
        {children}
        <ConsentPixel lang={lang} />
        <Analytics />
      </body>
    </html>
  );
}
