# Responsive audit, 2026-12-05

Method: every route loaded in same-origin iframes of the target width in Chrome (real layout, real media queries), scrolled top to bottom to trigger reveals, then measured: documentElement scrollWidth vs clientWidth, any element past the viewport edge (ignoring ones clipped by an ancestor), clipped text, <13px text and <40px tap boxes on phones, image aspect distortion, input font size (iOS zoom), hero title vs subtitle collisions. Screenshots judged by eye at 390 (home, songs and its panels, concerts and an opened panel, glenn, menu overlay, stories), 768 (songs), landscape 844x390 (home, songs), 360 (de home).

Routes: / /about /contact /live /stories /stories/glenn /stories/donkey /concerts /songs /en/sync /notes /notes/stanna-is-out /shop /works/langs-med-vagen-album /works/gone-ep (/sync and /storyteller are redirects to the subdomain / Stories).
Viewports: 360x740, 390x844, 430x932, 768x1024, 844x390, 1024x768, 1280x800, 1440x900, 1920x1080 (all routes), plus 320, 600, 700, 900, 1000 wide on 13 key routes (overflow only), plus /de /fi /sv versions of home, about, contact, live, stories, glenn, concerts, songs, notes, shop at 360, and /de /fi on concerts, songs at the edge widths.

## Found and fixed

| Where | Viewport | Problem | Fix (commit) |
|---|---|---|---|
| Home, Songs/Concerts/Storytelling toggle (SongsStories) | 360-430 | Toggle 515px wide in a 343px column: horizontal overflow of the whole page | Phone rules in the component style block: toggle max-width 100%, tighter padding and letter-spacing, hidden width-sizing pseudo word (76f9a77) |
| Home, booking sheet toggle (BookingConversation) | 360 | Same overflow (385px) | same (76f9a77) |
| Home, booking occasion chips | 360-430 | 4 nowrap chips per row, text spilling out of pills, grid 380px in 318px column | 2 columns up to 700px, chips may wrap, min-height 44px (76f9a77) |
| Home, booking heading | 360, /de /fi /sv | `white-space: nowrap !important` headline ("Lass uns deine Veranstaltung planen") 431px in 318px: page overflow | wraps with balance on phones (891b1d9) |
| Home hero wordmark | 360 | ERIK SJOHOLM 352px in 358px, 3px side margin | scales with vw on <=430px, 15px margin at 360, 13px at 320 (e4e75c6) |
| Concerts cards | 390-900 | 4 formats laid out 2/1/1 with empty cells (panel row sat after the third card) | 2x2 on 2-column widths, detail panel opens under its own pair; close and gallery arrows 44px (3897b99, 1de343e) |
| Show pages with long titles (donkey, whistler, luck, any de/fi/sv) | 360 | Title wraps to 2-3 lines and grows upward over the subtitle (overlap) | HeroTitle measures its own height, subtitle offset follows (39a1cb2) |
| Songs page phone | <=640 | Switch labels 9.6px and 41px high, section labels 10px, 4-column singles grid, cramped featured row | 44px switches, 11px+ labels, 3-column singles, smaller cover in featured row (4a5a4d0) |
| Contact, live, home footer | phones | Email and social links 26-38px high; home footer text 8px | 44px tap heights, footer 11px (4a5a4d0) |
| Newsletter email field | iOS | 15.2px font: Safari zooms page on focus | 16px (0486217) |
| Background slideshow | 360-844 | Ken Burns bleed gave 1px scroll width | overflow: clip on wrapper (39a1cb2) |

## Checked and fine
No horizontal overflow on any route at any tested width (320-1920), including de/fi/sv at 360. No distorted images (object-fit fill with ratio drift) at 390 or 1440. Menu overlay scrolls when taller than the screen (fixed, overflow auto), items 74px high. Landscape phone: banners fill the viewport, titles bottom-left, no collisions. Songs amplifier: stacked switches + display below 900px, knob hidden there (by design). Custom-song list, license panel, albums grid fine at 390 and 768. Desktop home below the hero loads after the intro lock; measured at 1024-1920 with a longer wait, clean.

## Still imperfect / decisions for Erik
- Small uppercase eyebrow labels (meta lines, "Index", menu sub-lines, album years) stay 10-12px by design on phones; they are labels, not body text. Say if you want a global 12px floor (needs globals.css, then restart the dev server).
- Album tile title on the home Songs row clamps to two lines and the long title is 4px short of fitting at 430px (ellipsis by design, no layout break).
- Stories index and home card rows are horizontal swipe rows on phones (62% cards, next card peeking). Kept as designed.
- Shop has no products in dev, so the product page and cart drawer were not laid out with real data; drawer was verified offscreen only.
- ESLint react-hooks errors in BookingConversation, SongsPage, SongsStories were there before this pass (setState in effect, hash assignment); not touched.

No globals.css edits were made: no dev-server restart needed. Component files touched: SongsStories, BookingConversation, ConcertCards, SongsPage, HeroTitle, HeroName, PersistentBackground, BeehiivForm, app/[locale]/page.tsx, contact/page.tsx, live/page.tsx.
