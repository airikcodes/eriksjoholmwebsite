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
export type ConcertConcept = { id: string; works: string[]; songs?: string[]; photo?: ConcertPhoto & { pos: string } };

export const CONCERT_CONCEPTS: ConcertConcept[] = [
  { id: 'walkabout', works: ['troubadour', 'duo', 'trio', 'band'] },   // DRAFT for Erik. NEEDS PHOTO (a real Walkabout performance photo; typographic card until then)
  { id: 'christmas', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik
    photo: { src: '/images/concerts/christmas-gig-1600.jpg', w: 1066, h: 1600, pos: '60% 45%', alt: 'A warmly lit Christmas tree with pink and gold baubles', credit: 'Photo: Kostas Dimopoulos / Pexels' } }, // photo: Pexels, Kostas Dimopoulos (free licence)
  { id: 'valentines', works: ['troubadour', 'duo'],   // DRAFT for Erik
    photo: { src: '/images/concerts/valentines-gig-1600.jpg', w: 1066, h: 1600, pos: '50% 40%', alt: 'A couple kissing on a beach, seen through a heart of red petals', credit: 'Photo: How Far From Home / Pexels' } }, // photo: Pexels, How Far From Home (free licence)
  { id: 'livingroom', works: ['troubadour', 'duo'],   // DRAFT for Erik
    photo: { src: '/images/concerts/troubadour/troubadour-07.jpg', w: 1500, h: 2000, pos: '50% 40%', alt: 'Erik Sjøholm singing and playing guitar in front of a bookshelf, black and white' } },
  { id: 'garden', works: ['troubadour', 'duo', 'trio'],   // DRAFT for Erik
    photo: { src: '/images/concerts/garden-gig-1600.jpg', w: 1200, h: 1600, pos: '50% 62%', alt: 'People gathered in a park under trees with balloons and bunting', credit: 'Photo: storybyphil / Pexels' } }, // photo: Pexels, storybyphil (free licence)
  { id: 'wedding', works: ['troubadour', 'duo', 'trio', 'band'],   // DRAFT for Erik
    photo: { src: '/images/concerts/wedding-gig-1600.jpg', w: 1066, h: 1600, pos: '55% 62%', alt: 'A couple holding hands, showing their wedding rings', credit: 'Photo: feyzayildirimphoto / Pexels' } }, // photo: Pexels, feyzayildirimphoto (free licence)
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
    photo: { src: '/images/concerts/baptism-1600.jpg', w: 1600, h: 2400, pos: '50% 45%', alt: 'Three beeswax candles beside a brass baptismal font in a softly lit church.', credit: 'Photo: Ron Lach / Pexels' } },
  { id: 'wedding-ceremony', works: ['troubadour', 'duo', 'trio'], songs: [],   // DRAFT for Erik
    photo: { src: '/images/concerts/wedding-gig-1600.jpg', w: 1066, h: 1600, pos: '55% 62%', alt: 'A couple holding hands, showing their wedding rings', credit: 'Photo: feyzayildirimphoto / Pexels' } },
  { id: 'farewell', works: ['troubadour', 'duo'], songs: [], quiet: true,   // DRAFT for Erik
    photo: { src: '/images/concerts/farewell-1600.jpg', w: 1600, h: 2396, pos: '45% 40%', alt: 'White flowers and dried grasses resting on a polished wooden coffin.', credit: 'Photo: Pavel Danilyuk / Pexels' } },
  { id: 'milestone', works: ['troubadour', 'duo', 'trio'], songs: [],   // DRAFT for Erik
    photo: { src: '/images/concerts/milestone-1600.jpg', w: 1600, h: 2400, pos: '50% 55%', alt: 'A cake with flowers, golden candles and a sparkler in warm afternoon light.', credit: 'Photo: Pexels' } },
];
export const CONFIG_MOMENT_IDS = ['baptism', 'wedding-ceremony', 'farewell', 'milestone'] as const;
export const CONFIG_CONCERT_IDS = ['walkabout', 'christmas', 'valentines', 'livingroom', 'garden', 'wedding'] as const;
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
