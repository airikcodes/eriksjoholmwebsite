// Songs that /listen can lead with. Each ad links to its own song: /listen?song=<key>
// `playlist` is the public Spotify playlist that starts with the song. Without one, the Spotify link opens the track itself.
const TOP_PICKS = 'https://open.spotify.com/playlist/17R0zcBpIDT5KMDeq84AQg';

export type SmartLinkSong = {
  work: string;      // slug in data/works.ts (title and cover come from there)
  trackId: string;   // Spotify track id, used for the Spotify link when there is no playlist
  artist: string;
  playlist?: string;
};

export const SMARTLINK_SONGS: Record<string, SmartLinkSong> = {
  'even-the-gods': {
    work: 'even-the-gods-2021',
    trackId: '1JxdpPtReDS1NTl46Qv2VT',
    artist: 'Erik Sjøholm',
    playlist: TOP_PICKS,
  },
  'for-att-do-maste-vi-leva': {
    work: 'for-att-do-maste-vi-leva',
    trackId: '10t8gOdq0w8lc3cIobpiAj',
    artist: 'Erik Sjøholm & Emil Nordström',
  },
};

export const DEFAULT_SONG = 'even-the-gods';

export function pickSong(key?: string | string[]): { key: string; song: SmartLinkSong } {
  const k = Array.isArray(key) ? key[0] : key;
  if (k && SMARTLINK_SONGS[k]) return { key: k, song: SMARTLINK_SONGS[k] };
  return { key: DEFAULT_SONG, song: SMARTLINK_SONGS[DEFAULT_SONG] };
}
