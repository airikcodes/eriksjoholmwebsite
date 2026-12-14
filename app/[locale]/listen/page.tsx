import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from '@/lib/dictionaries';
import { getWork } from '@/data/works';
import SmartLink from '@/components/SmartLink';

// Campaign landing page ("smart link") for paid ads. Not for search engines: the ads send the traffic.
export const metadata: Metadata = {
  title: 'För att dö, måste vi leva — Erik Sjøholm',
  description: 'Listen to the new single by Erik Sjøholm and Emil Nordström.',
  robots: { index: false, follow: false },
};

// The preview is Spotify's own embed (loads only after a tap). Playlist link below.
const PLAYLIST_URL: string | undefined = 'https://open.spotify.com/playlist/37i9dQZF1DZ06evO14LCYV';

export default async function Listen({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const w = getWork('for-att-do-maste-vi-leva');
  if (!w) notFound();

  const platforms = [
    w.spotifyUrl && { id: 'spotify', label: 'Spotify', href: w.spotifyUrl },
    w.appleMusicUrl && { id: 'apple-music', label: 'Apple Music', href: w.appleMusicUrl },
    w.youtubeMusicUrl && { id: 'youtube-music', label: 'YouTube Music', href: w.youtubeMusicUrl },
    w.tidalUrl && { id: 'tidal', label: 'Tidal', href: w.tidalUrl },
  ].filter(Boolean) as { id: string; label: string; href: string }[];

  // English first; other languages follow later.
  return (
    <SmartLink
      title={w.title}
      artist="Erik Sjøholm & Emil Nordström"
      cover={w.coverImage ?? '/images/portrait.jpg'}
      spotifyTrackId={(w.spotifyUrl ?? '').split('/track/')[1]?.split('?')[0] ?? ''}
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
