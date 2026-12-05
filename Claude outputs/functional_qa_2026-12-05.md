# Functional QA log, 2026-12-05 (branch staging)

Crawl: 62 routes (en/de/sv, all shows, works, notes, shop) from internal links: all 200 (library and works redirect as designed). Bogus slugs and unknown locale give 404. External links reviewed: Spotify, Tidal, disco, Instagram, YouTube, LinkedIn, Facebook, DAI Heidelberg, sync subdomain. No storyteller.eriksjoholm.com links in rendered pages (only STORYTELLER_URL constant in lib/library.ts, unused in app/components). No href="#", all mailto are erik@eriksjoholm.com. Dead anchor: none (only #live-performance on home, handled by BookingConversation hashchange).
Media: all img/video/background URLs in SSR HTML return 200; no image above 1.5 MB (videos pearl-cover 2.4 MB, first-gig 4.7 MB are lazy). Two GLENN band videos on home have no poster.
Console: no errors/warnings on home en/de, songs en/sv, concerts, live, about, shop, notes, contact, stories, stories/glenn.
SEO: title, description, canonical (English URL for all locales, deliberate), OG image 200, one h1, html lang matches locale on all checked pages.
Interactions verified OK: concierge pills, carousel dots, menu open/close/navigate/back (hero video keeps playing), concerts cards open/close, Book deep links preselect format, #book-storytelling-myths preselects show, amplifier pills/knob/arrow keys, singles show-all, album tiles, scroll restoration on back.

Fixed:
1. Songs #custom-song / #license did not scroll to the amplifier (panel hidden in SSR HTML): components/SongsPage.tsx (dca22e7)
2. Language switch on an explicit /en/ URL produced /de/en/concerts: components/TopBar.tsx, HeroLanguages.tsx (2c9d9c9)
3. Newsletter error text pointed to a personal gmail: BeehiivForm + all 8 dictionaries -> erik@eriksjoholm.com (8df72c2)
4. /llms.txt returned 404 because proxy rewrote it to /en/llms.txt: proxy.ts matcher (see git log)

Not fixed:
- eslint: 19 errors, all React Compiler rules (setState in effect, refs during render, impure call) in BookingConversation, GliderVideo, HeroWriting, LiveCarousel, PersistentBackground, PreviewLiveCarousel, SongConcierge, SongsPage, SongsStories. Behaviour works; refactor is risky, left. 32 warnings left.
- tsc: only the known error in Claude outputs/page_template.tsx.
- next build skipped (dev server running on same dir; .next conflicts).
- /en/storyteller and /en/sync render (200) while unprefixed /storyteller and /sync redirect: next.config redirect patterns exclude "en". Needs adding en to the patterns (config change restarts dev server, so not done).
- Silaba show has no entry in PIECES/PIECE_SLUGS (BookingConversation), so its book link does not preselect. Decision: is Silaba bookable?
- Home GLENN videos missing poster; newsletter uses native browser email validation, no inline message.
