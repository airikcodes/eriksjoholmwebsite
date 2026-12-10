/* Music-gig formats shown on the Concerts page (app/[locale]/concerts/page.tsx).
   Descriptions below are drafts from Erik's own wording; he reacts to them in place. */

export const CONCERTS_LABEL = 'Concerts';
export const CONCERTS_SUBTITLE = 'Live music for your occasion.'; // DRAFT for Erik
export const CONCERTS_DESCRIPTION = 'Book Erik Sjøholm for concerts: solo troubadour, duo, trio or full band, for festivals, venues and private events.'; // DRAFT for Erik

export type ConcertPhoto = { src: string; w: number; h: number; alt: string; credit?: string };
/* cover = the poster-card photo (object-fit: cover around the focal point pos); photos = the whole-photo strip under the description. */
export type ConcertFormat = { id: string; name: string; description?: string; cover?: ConcertPhoto & { pos: string }; photos: ConcertPhoto[] };

export const CONCERT_FORMATS: ConcertFormat[] = [
  { id: 'troubadour', name: 'Erik Sjøholm Troubadour',
    description: 'Just me, an acoustic guitar and my songs. Intimate, flexible, and it works almost anywhere.', // DRAFT for Erik
    cover: { src: '/images/concerts/troubadour/troubadour-06.jpg', w: 2000, h: 1500, pos: '68% 40%', alt: 'Erik Sjøholm singing at the microphone with guitar, black and white' }, // DRAFT for Erik: only three solo concert photos so far (storytelling-show photos removed); more candidates in Claude outputs/_concert_format_candidates/round2/
    photos: [
      { src: '/images/concerts/troubadour/troubadour-06.jpg', w: 2000, h: 1500, alt: 'Erik Sjøholm singing at the microphone with guitar, black and white' },
      { src: '/images/concerts/troubadour/troubadour-05.jpg', w: 2000, h: 1500, alt: 'Erik Sjøholm singing at the microphone with guitar at an outdoor concert, black and white' },
      { src: '/images/concerts/troubadour/troubadour-09.jpg', w: 2000, h: 1333, alt: 'Erik Sjøholm with guitar at the microphone in a red-lit venue' }, // DRAFT for Erik: confirm this is a concert, not a storytelling show
    ] },
  { id: 'duo', name: 'Erik Sjøholm Duo',
    description: 'Me on vocals and guitar with a second musician on piano, drums or guitar. Fuller than solo, but still close.', // DRAFT for Erik
    cover: { src: '/images/concerts/duo-lineup-1600.jpg', w: 1600, h: 2133, pos: '35% 40%', alt: 'Erik Sjøholm and a musician playing as a duo, one on guitar and one seated on a cajón, each at a microphone, backlit by low sun on a wooden terrace' },   // both faces kept in frame (Erik y 22-30%, the second musician y 40-48%, she sits at x 0-35%): x biased left so she is not cut off, y near the faces; sepia/B&W behind-the-scenes photo; alt is deliberately neutral (no names)
    photos: [
      { src: '/images/concerts/duo-lineup-1600.jpg', w: 1600, h: 2133, alt: 'Erik Sjøholm and a musician playing as a duo, one on guitar and one seated on a cajón, each at a microphone, backlit by low sun on a wooden terrace' },
      { src: '/images/concerts/duo/duo-02.jpg', w: 1500, h: 2000, alt: 'Erik Sjøholm with a percussionist on cajón, black and white' },
      { src: '/images/concerts/duo/duo-03.jpg', w: 2000, h: 1500, alt: 'Erik Sjøholm with a percussionist on cajón at dusk' }, // DRAFT for Erik: a child is climbing the tree behind (face not clear); drop if unwanted
    ] },
  { id: 'trio', name: 'Erik Sjøholm Trio',
    description: 'Vocals and guitar with drums or percussion and bass. A warm, driving sound for stages and festivals.', // DRAFT for Erik
    cover: { src: '/images/concerts/trio/trio-01.jpg', w: 960, h: 960, pos: '55% 50%', alt: 'Trio with cajón, vocals and guitar by a lake, black and white' }, // DRAFT for Erik: Pop Dean trio photos (low resolution, shown at native size only)
    photos: [
      { src: '/images/concerts/trio/trio-01.jpg', w: 960, h: 960, alt: 'Trio with cajón, vocals and guitar by a lake, black and white' },
      { src: '/images/concerts/trio/trio-02.jpg', w: 638, h: 638, alt: 'Trio with guitar and cajón indoors, black and white' }, // DRAFT for Erik: a Pop Dean sign is visible on the wall; crop it out if unwanted
    ] },
  { id: 'band', name: 'Erik Sjøholm Band',
    description: 'A full band of four or more, with drums, bass, keyboards and guitar. Horns and strings can join when the stage allows.', // DRAFT for Erik
    cover: { src: '/images/concerts/band/band-01.jpg', w: 2000, h: 1500, pos: '60% 50%', alt: 'Erik Sjøholm with his full band on stage, black and white' },
    photos: [
      { src: '/images/concerts/band/band-01.jpg', w: 2000, h: 1500, alt: 'Erik Sjøholm with his full band on stage, black and white' },
      { src: '/images/concerts/band/band-06.jpg', w: 1328, h: 2000, alt: 'Erik Sjøholm with his band on a festival stage' },
      { src: '/images/concerts/band/band-05.jpg', w: 2000, h: 1328, alt: 'Erik Sjøholm singing with two bandmates at a festival' },
      { src: '/images/concerts/band/band-02.jpg', w: 1600, h: 1066, alt: 'Erik Sjøholm with his band in blue stage light' },
      { src: '/images/concerts/band/band-03.jpg', w: 1333, h: 2000, alt: 'Erik Sjøholm with guitar at a venue gig with his band' },
    ] },
];

/* Concert concepts (occasions) shown as posters under the format list on the Concerts page.
   Names and texts are in the dictionaries (ui.concerts.concepts.<id>), all DRAFT for Erik.
   works = which formats can play it. songs = optional song list: shown only when it has entries (none supplied yet, so none shown).
   photo = a photo not used elsewhere on the page; missing photo = the poster shows a typographic fallback. */
export type ConcertConcept = { id: string; works: string[]; songs?: string[]; photo?: ConcertPhoto & { pos: string }; slides?: string[] /* photo slideshow shown in the poster window on the landing cards (crossfade) */ };

export const CONCERT_CONCEPTS: ConcertConcept[] = [
  { id: 'live', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik: the general concert, poster-style card. Photo = troubadour-06 (b/w at the microphone)
    photo: { src: '/images/concerts/real-live-poster-v5.jpg', w: 1200, h: 1680, pos: '50% 40%', alt: 'Poster: Erik Sjøholm live, songs and stories; Erik singing and playing guitar at the Arbogast festival, black and white' }, slides: ['/images/concerts/slides/live-1.jpg', '/images/concerts/slides/live-2.jpg', '/images/concerts/slides/live-3.jpg', '/images/concerts/slides/live-4.jpg', '/images/concerts/slides/live-5.jpg'] },
  { id: 'walkabout', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik. Real stage photo (not from a Walkabout gig yet; swap when he has one)
    photo: { src: '/images/concerts/real-walkabout-poster-v3.jpg', w: 1200, h: 1680, pos: '50% 40%', alt: 'Poster for the concert Walkabout: Erik Sjøholm on stage in blue light' }, slides: ['/images/concerts/slides/walkabout-1.jpg', '/images/concerts/slides/walkabout-2.jpg', '/images/concerts/slides/walkabout-3.jpg', '/images/concerts/slides/walkabout-4.jpg'] },
  { id: 'langs-med-vagen', works: ['duo', 'band'],   // DRAFT for Erik: album and band with Emil Nordström; studio-session photo from the album page. poster-style card: the full-band photo (lmv-18, all six visible) whole on a cream frame like the Noel poster; confirm names and credit line
    photo: { src: '/images/concerts/real-lmv-poster-v4.jpg', w: 1200, h: 1680, pos: '50% 40%', alt: 'Poster for the concert Längs med vägen: the six musicians of the band standing in a row' }, slides: ['/images/concerts/slides/lmv-1.jpg', '/images/concerts/slides/lmv-2.jpg', '/images/concerts/slides/lmv-3.jpg', '/images/concerts/slides/lmv-4.jpg', '/images/concerts/slides/lmv-5.jpg'] },
  { id: 'endless', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik: concerts named after releases. Endless = EP (2009). Cover hot-linked from Spotify as in data/works.ts; swap for a real photo
    photo: { src: '/images/concerts/real-endless-poster-v2.jpg', w: 1200, h: 1680, pos: '50% 40%', alt: 'Poster for the concert Endless with the cover of the EP' } },
  { id: 'gone', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik: single (2024, with Mistasy)
    photo: { src: '/images/concerts/real-gone-poster-v2.jpg', w: 1200, h: 1680, pos: '50% 40%', alt: 'Poster for the concert Gone with the cover of the single' } },
  { id: 'old-silk-road', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik: single (2024). Cover hot-linked from Spotify as in data/works.ts; swap for a real photo
    photo: { src: '/images/concerts/real-osr-poster-v2.jpg', w: 1200, h: 1680, pos: '50% 40%', alt: 'Poster for the concert Old Silk Road with the cover of the single' } },
  { id: 'seasons', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik: the concert series Songs of the Seasons (autumn, winter, spring, summer). Poster-style card with photo slideshow
    photo: { src: '/images/concerts/real-seasons-poster-v3.jpg', w: 1200, h: 1680, pos: '50% 40%', alt: 'Poster for the concert series Songs of the Seasons: a seasonal live music series' }, slides: ['/images/concerts/slides/seasons-1.jpg', '/images/concerts/slides/seasons-2.jpg', '/images/concerts/slides/seasons-3.jpg', '/images/concerts/slides/seasons-4.jpg'] },
  { id: 'valentines', works: ['troubadour', 'duo'],   // DRAFT for Erik
    photo: { src: '/images/concerts/real-valentines-1600.jpg', w: 1600, h: 1067, pos: '54% 50%', alt: 'An acoustic guitar and a single red rose on a dark stage, lit warmly', credit: 'Photo: Alborz Sahebdivani' } }, // real photo replaces Pexels couple
  { id: 'livingroom', works: ['troubadour', 'duo'],   // DRAFT for Erik
    photo: { src: '/images/concerts/real-private-concert-1600.jpg', w: 1600, h: 2133, pos: '50% 48%', alt: 'Erik Sjøholm sitting with his guitar in a candle-lit attic living room, a guest standing beside him, the audience as dark silhouettes in the foreground' } },   // Erik's own behind-the-scenes photo of a real house concert (Visual_Assets/1. PHOTOS/3. Performance Photos - Vertical). DRAFT for Erik: a second person is in the shot, check she is fine with it being public
  { id: 'garden', works: ['troubadour', 'duo', 'trio'],   // DRAFT for Erik
    photo: { src: '/images/concerts/real-garden-1600.jpg', w: 1600, h: 1067, pos: '35% 50%', alt: 'Erik Sjøholm singing at the microphone on a terrace in summer, an audience gathered behind him', credit: 'Photo: Matti Keski-Kohtamäki' } }, // real photo replaces Pexels park
  { id: 'wedding', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik
    photo: { src: '/images/concerts/real-wedding-1600.jpg', w: 1600, h: 1200, pos: '45% 50%', alt: 'An evening outdoor gathering under strings of lights, guests sitting at small tables among the trees' } }, // DRAFT for Erik: real evening-garden photo (Amsterdam), not from a wedding; swap if you have a real wedding photo
];

/* Configurator (components/ConcertConfigurator.tsx): occasions without a poster. Texts: dictionaries ui.concerts.concepts.<id>. No photo = typographic fallback. */
export const CONFIG_EXTRA_CONCEPTS: ConcertConcept[] = [
  { id: 'company', works: ['troubadour', 'duo', 'trio', 'band'] },   // DRAFT for Erik. NEEDS PHOTO
  { id: 'other', works: ['troubadour', 'duo', 'trio', 'band'] },   // DRAFT for Erik. NEEDS PHOTO
];

/* Moments: a few songs for people who are actively listening (ceremonies). Texts: dictionaries ui.concerts.moments.<id>.
   songs: Erik fills these in (exact titles of songs he would play). Empty = nothing is shown on the card. Never invent titles.
   farewell has no price talk and no "Book" button (quiet "Write to me" link). No photo = typographic fallback. */
export type ConcertMoment = { id: string; works: string[]; songs: string[]; quiet?: boolean; photo?: ConcertPhoto & { pos: string } };
export const CONCERT_MOMENTS: ConcertMoment[] = [
  { id: 'baptism', works: ['troubadour', 'duo'], songs: [],   // DRAFT for Erik
    photo: { src: '/images/concerts/baptism-church-1600.jpg', w: 1600, h: 2133, pos: '60% 40%', alt: 'Erik singing and playing guitar at a baptism, the parents and the baby in a white gown beside him in a bright church.' } }, // Erik's own photo (Pexels candles kept as baptism-pexels-1600.jpg)
  { id: 'wedding-ceremony', works: ['troubadour', 'duo', 'trio'], songs: [],   // DRAFT for Erik
    photo: { src: '/images/concerts/wedding-gig-1600.jpg', w: 1066, h: 1600, pos: '55% 62%', alt: 'A couple holding hands, showing their wedding rings', credit: 'Photo: feyzayildirimphoto / Pexels' } },
  { id: 'farewell', works: ['troubadour', 'duo'], songs: [], quiet: true,   // DRAFT for Erik
    photo: { src: '/images/concerts/real-farewell-1600.jpg', w: 1067, h: 1600, pos: '50% 40%', alt: 'A quiet lake seen through fir trees from a mountain meadow in soft light' } }, // real photo replaces Pexels coffin image
  { id: 'milestone', works: ['troubadour', 'duo', 'trio'], songs: [],   // DRAFT for Erik
    photo: { src: '/images/concerts/real-milestone-1600.jpg', w: 1600, h: 1067, pos: '62% 50%', alt: 'A birthday breakfast table on a mountain meadow with a 30 sign' } }, // real photo (a 30th birthday in the mountains) replaces Pexels cake
];
export const CONFIG_MOMENT_IDS = ['baptism', 'wedding-ceremony', 'farewell', 'milestone'] as const;
export const CONFIG_CONCERT_IDS = ['live', 'langs-med-vagen', 'walkabout'] as const;   // concerts named after releases (Erik, 2026-12-07 test). Christmas, valentines, livingroom, garden and wedding concerts are out of the cards; data and texts stay
export const CONFIG_OCCASIONS = [...CONFIG_MOMENT_IDS, ...CONFIG_CONCERT_IDS, 'company', 'other'] as const;   // company / other: old ?concept= links only
export const CONFIG_GUESTS = ['small', 'mid', 'large'] as const;
export const CONFIG_FEELS = ['quiet', 'singalong', 'dancing'] as const;
export type ConfigGuests = (typeof CONFIG_GUESTS)[number];
export type ConfigFeel = (typeof CONFIG_FEELS)[number];

/* Rule-based lineup: small = Troubadour; about 30 = Duo, or Trio for dancing; 80+ = Trio, or Band for dancing.
   Then limited to the lineups the occasion allows (closest one). */
export function suggestLineup(guests: ConfigGuests, feel: ConfigFeel, works: string[]): string {
  const order = ['troubadour', 'duo', 'trio', 'band'];
  const want = guests === 'small' ? (feel === 'dancing' ? 'duo' : 'troubadour')
    : guests === 'mid' ? (feel === 'dancing' ? 'trio' : 'duo')
    : (feel === 'dancing' ? 'band' : 'trio');
  if (works.includes(want)) return want;
  const wi = order.indexOf(want);
  return [...works].sort((a, b) => Math.abs(order.indexOf(a) - wi) - Math.abs(order.indexOf(b) - wi))[0] ?? want;
}

/* Three doors on the landing-page Moments tab (components/MomentsGrid.tsx) and their pages (app/[locale]/concerts/for/[door]).
   Texts: dictionaries ui.concerts.doors / ui.concerts.groups, all DRAFT for Erik (English first). Cards inside a group open app/[locale]/concerts/[id]. */
export type ConcertDoor = { id: 'private' | 'company' | 'stage'; photo?: ConcertPhoto & { pos: string }; groups: { id: 'ceremonies' | 'privateConcerts' | 'stage'; ids: string[] }[] };
export const CONCERT_DOORS: ConcertDoor[] = [
  { id: 'private', photo: { src: '/images/concerts/real-garden-1600.jpg', w: 1600, h: 1067, pos: '35% 50%', alt: 'Erik Sjøholm singing on a terrace in summer, an audience gathered behind him', credit: 'Photo: Matti Keski-Kohtamäki' },
    groups: [{ id: 'ceremonies', ids: ['baptism', 'wedding-ceremony', 'farewell', 'milestone'] }, { id: 'privateConcerts', ids: ['livingroom', 'garden', 'valentines', 'wedding'] }] },
  { id: 'company', groups: [] },   // DRAFT for Erik. NEEDS PHOTO and his own wording of what he offers companies
  { id: 'stage', photo: { src: '/images/live/web/04-mezrab-band.jpg', w: 1600, h: 1066, pos: '50% 40%', alt: 'Erik Sjøholm on stage' }, groups: [{ id: 'stage', ids: ['walkabout'] }] },
];
export const DOOR_OF: Record<string, 'private' | 'stage'> = { walkabout: 'stage' };   // everything else with a detail page sits under the private door

/* Duotone tint per Moments card (components/MomentsGrid.tsx), same effect as "De tre verken" in the Kulturfonden application:
   photo in greys, light = highlights, dark = shadows. One colour per moment, chosen to fit it. DRAFT for Erik. */
export const CARD_TINTS: Record<string, { light: string; dark: string }> = {
  // the release concerts (walkabout, endless, gone, old-silk-road) keep their own colours: no tint (Erik, 2026-12-07)
  baptism: { light: '#9CC8EE', dark: '#17335A' },              // sky blue
  'wedding-ceremony': { light: '#F5B9C6', dark: '#5E1C3A' },   // blush pink
  farewell: { light: '#BDB8DE', dark: '#26233F' },             // quiet lavender
  milestone: { light: '#FFD54F', dark: '#6A4300' },            // golden yellow
  valentines: { light: '#F47A68', dark: '#58101C' },           // red
  livingroom: { light: '#F4A862', dark: '#55260C' },           // terracotta / candle orange
  garden: { light: '#CFE06E', dark: '#2C4710' },               // summer lime
  wedding: { light: '#F2C6A0', dark: '#5C2E1E' },              // champagne
};
