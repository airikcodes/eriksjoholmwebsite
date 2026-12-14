import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from '@/lib/dictionaries';
import { getWork } from '@/data/works';
import SmartLink from '@/components/SmartLink';

// Campaign landing page ("smart link") for paid ads. Not for search engines: the ads send the traffic.
export const metadata: Metadata = {
  title: 'Even the Gods — Erik Sjøholm',
  description: 'Listen to Even the Gods by Erik Sjøholm.',
  robots: { index: false, follow: false },
};

// The preview is Spotify's own embed (loads only after a tap). Playlist link below.
const TRACK_ID = '1JxdpPtReDS1NTl46Qv2VT';
const PLAYLIST_URL: string | undefined = 'https://open.spotify.com/playlist/37i9dQZF1DZ06evO14LCYV';

export default async function Listen({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const w = getWork('even-the-gods-2021');
  if (!w) notFound();

  // Even the Gods (2021): only the Spotify track and cover are certain; the other platforms open a search for the song.
  const q = encodeURIComponent('Erik Sjøholm Even the Gods');
  const platforms = [
    { id: 'spotify', label: 'Spotify', href: `https://open.spotify.com/track/${TRACK_ID}` },
    { id: 'apple-music', label: 'Apple Music', href: `https://music.apple.com/search?term=${q}` },
    { id: 'youtube-music', label: 'YouTube Music', href: `https://music.youtube.com/search?q=${q}` },
    ...(w.tidalUrl ? [{ id: 'tidal', label: 'Tidal', href: w.tidalUrl }] : []),
  ];

  // English first; other languages follow later.
  return (
    <SmartLink
      title={w.title}
      artist="Erik Sjøholm"
      cover={w.coverImage ?? '/images/portrait.jpg'}
      spotifyTrackId={TRACK_ID}
      platforms={platforms}
      playlistUrl={PLAYLIST_URL}
      playlistLabel="More songs on Spotify"
      playLabel="Play preview"
      platformsHeading="Listen on"
      signupHeading="Hear what comes next"
      signupSub="New songs and stories, a few letters a year. Nothing else."
      signupButton="Sign up"
      signupDone="You're in. Watch for the first letter."
      signupError="Something went wrong. Try again or write to erik@eriksjoholm.com."
      signupConsent="I agree to receive Erik's newsletter by email. I can unsubscribe at any time."
    />
  );
}
