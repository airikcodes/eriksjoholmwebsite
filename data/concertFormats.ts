/* Music-gig formats shown on the Concerts page (app/[locale]/concerts/page.tsx).
   Descriptions below are drafts from Erik's own wording; he reacts to them in place. */

export const CONCERTS_LABEL = 'Concerts';
export const CONCERTS_SUBTITLE = 'Four ways to bring the music to your stage.'; // DRAFT for Erik
export const CONCERTS_DESCRIPTION = 'Book Erik Sjøholm for concerts: solo troubadour, duo, trio or full band, for festivals, venues and private events.'; // DRAFT for Erik

export type ConcertPhoto = { src: string; w: number; h: number; alt: string };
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
    cover: { src: '/images/concerts/duo/duo-01.jpg', w: 1328, h: 2000, pos: '50% 50%', alt: 'Erik Sjøholm with a percussionist' },
    photos: [
      { src: '/images/concerts/duo/duo-01.jpg', w: 1328, h: 2000, alt: 'Erik Sjøholm with a percussionist on congas' },
      { src: '/images/concerts/duo/duo-02.jpg', w: 1500, h: 2000, alt: 'Erik Sjøholm with a percussionist on cajón, black and white' },
      { src: '/images/concerts/duo/duo-03.jpg', w: 2000, h: 1500, alt: 'Erik Sjøholm with a percussionist on cajón at dusk' }, // DRAFT for Erik: a child is climbing the tree behind (face not clear); drop if unwanted
    ] },
  { id: 'trio', name: 'Erik Sjøholm Trio',
    description: 'Vocals and guitar with drums or percussion and bass. A warm, driving sound for stages and festivals.', // DRAFT for Erik
    // DRAFT for Erik: trio photos pending (Erik will find the pictures himself; no cover, no strip until then)
    photos: [] },
  { id: 'band', name: 'Erik Sjøholm Band',
    description: 'A full band of four or more, with drums, bass, keyboards and guitar. Horns and strings can join when the stage allows.', // DRAFT for Erik
    cover: { src: '/images/concerts/band/band-04.jpg', w: 1328, h: 2000, pos: '50% 30%', alt: 'Erik Sjøholm singing with his band at a festival' },
    photos: [
      { src: '/images/concerts/band/band-04.jpg', w: 1328, h: 2000, alt: 'Erik Sjøholm singing with his band at a festival' },
      { src: '/images/concerts/band/band-03.jpg', w: 1333, h: 2000, alt: 'Erik Sjøholm with guitar at a venue gig with his band' },
      { src: '/images/concerts/band/band-01.jpg', w: 2000, h: 1500, alt: 'Erik Sjøholm with his band on stage, black and white' },
      { src: '/images/concerts/band/band-02.jpg', w: 1600, h: 1066, alt: 'Erik Sjøholm with his band in blue stage light' },
    ] },
];
