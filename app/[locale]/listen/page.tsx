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
const PLAYLIST_URL = 'https://open.spotify.com/playlist/17R0zcBpIDT5KMDeq84AQg';

export default async function Listen({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const w = getWork('even-the-gods-2021');
  if (!w) notFound();

  // One button only: it opens the Top Picks playlist, which starts with Even the Gods.
  const platforms = [
    { id: 'spotify-playlist', label: 'Spotify', href: PLAYLIST_URL },
    { id: 'tidal', label: 'Tidal', href: 'https://tidal.com/artist/47687355' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCKmXPSStGZbkvGFXnq6koBg' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/eriksjoholmofficial' },
    { id: 'facebook', label: 'Facebook', href: 'https://facebook.com/eriksjoholmffofficial/' },
  ];

  // English first; other languages follow later.
  return (
    <SmartLink
      title={w.title}
      artist="Erik Sjøholm"
      cover={w.coverImage ?? '/images/portrait.jpg'}
      spotifyTrackId={TRACK_ID}
      platforms={platforms}
      playlistLabel="More songs"
      playLabel="Play preview"
      platformsHeading="Listen on"
      signupHeading="Newsletter"
      signupSub=""
      signupButton="Sign up"
      signupDone="You're in. Watch for the first letter."
      signupError="Something went wrong. Try again or write to erik@eriksjoholm.com."
      signupConsent="Agree to receive the newsletter by email."
      consentQuestion="Allow ad tracking?"
      consentNo="No thanks"
      consentYes="Accept"
    />
  );
}
