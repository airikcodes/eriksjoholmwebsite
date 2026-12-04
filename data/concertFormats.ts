/* Music-gig formats shown on the Concerts page (app/[locale]/concerts/page.tsx).
   Names only for now. A block's description stays hidden until Erik supplies the line:
   TODO(Erik): description for each format below. Set `description` and it appears automatically. */
export const CONCERTS_LABEL = 'Concerts';
export type ConcertFormat = { id: string; name: string; description?: string };

export const CONCERT_FORMATS: ConcertFormat[] = [
  { id: 'troubadour', name: 'Erik Sjøholm Troubadour' /* TODO(Erik): description */ },
  { id: 'duo',        name: 'Duo'                      /* TODO(Erik): description */ },
  { id: 'trio',       name: 'Trio'                     /* TODO(Erik): description */ },
  { id: 'band',       name: 'Band'                     /* TODO(Erik): description */ },
];
