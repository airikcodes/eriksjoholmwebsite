import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from '@/lib/dictionaries';
import { getWork } from '@/data/works';
import SmartLink from '@/components/SmartLink';
import { pickSong } from '@/lib/smartlink-songs';

// Campaign landing page ("smart link") for paid ads. Not for search engines: the ads send the traffic.
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ song?: string | string[] }> }): Promise<Metadata> {
  const { song } = await searchParams;
  const w = getWork(pickSong(song).song.work);
  const title = w?.title ?? 'Listen';
  return {
    title: `${title} — Erik Sjøholm`,
    description: `Listen to ${title} by Erik Sjøholm.`,
    robots: { index: false, follow: false },
  };
}

export default async function Listen({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ song?: string | string[] }> }) {
  const { locale } = await params;
  const { song: songParam } = await searchParams;
  const { song } = pickSong(songParam);
  if (!hasLocale(locale)) notFound();
  const w = getWork(song.work);
  if (!w) notFound();

  // The Spotify link opens the song's playlist, or the track itself when it has no playlist yet.
  const platforms = [
    song.playlist
      ? { id: 'spotify-playlist', label: 'Spotify', href: song.playlist }
      : { id: 'spotify-track', label: 'Spotify', href: `https://open.spotify.com/track/${song.trackId}` },
    { id: 'tidal', label: 'Tidal', href: 'https://tidal.com/artist/47687355' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCKmXPSStGZbkvGFXnq6koBg' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/eriksjoholmofficial' },
    { id: 'facebook', label: 'Facebook', href: 'https://facebook.com/eriksjoholmffofficial/' },
  ];

  // English first; other languages follow later.
  return (
    <SmartLink
      title={w.title}
      artist={song.artist}
      cover={w.coverImage ?? '/images/portrait.jpg'}
      spotifyTrackId={song.trackId}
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
