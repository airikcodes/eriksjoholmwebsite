/* Music-gig formats shown on the Concerts page (app/[locale]/concerts/page.tsx).
   Descriptions below are drafts from Erik's own wording; he reacts to them in place. */
export const CONCERTS_LABEL = 'Concerts';
export const CONCERTS_SUBTITLE = 'Four ways to bring the music to your stage.'; // DRAFT for Erik
export const CONCERTS_DESCRIPTION = 'Book Erik Sjøholm for concerts: solo troubadour, duo, trio or full band, for festivals, venues and private events.'; // DRAFT for Erik
export type ConcertFormat = { id: string; name: string; description?: string };

export const CONCERT_FORMATS: ConcertFormat[] = [
  { id: 'troubadour', name: 'Erik Sjøholm Troubadour',
    description: 'Just me, an acoustic guitar and my songs. Intimate, flexible, and it works almost anywhere.' }, // DRAFT for Erik
  { id: 'duo', name: 'Erik Sjøholm Duo',
    description: 'Me on vocals and guitar with a second musician on piano, drums or guitar. Fuller than solo, but still close.' }, // DRAFT for Erik
  { id: 'trio', name: 'Erik Sjøholm Trio',
    description: 'Vocals and guitar with drums or percussion and bass. A warm, driving sound for stages and festivals.' }, // DRAFT for Erik
  { id: 'band', name: 'Erik Sjøholm Band',
    description: 'A full band of four or more, with drums, bass, keyboards and guitar. Horns and strings can join when the stage allows.' }, // DRAFT for Erik
];
