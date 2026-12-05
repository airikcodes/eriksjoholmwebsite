import type { FeaturedCustomSong } from '@/data/customSongs';

interface Props {
  songs: FeaturedCustomSong[];
  playlistUrl: string;
  moreLabel?: string;
}

/* Example songs as cover-art tiles, the same tile style as the album rows on the Songs page (classes .sv2-albums / .sv2-tile / .sv2-cover /
   .sv2-album-title / .sv2-link are defined in components/SongsPage.tsx). Each tile still opens its streaming page in a new tab. */
export default function CustomSongPlayer({ songs, playlistUrl, moreLabel = 'Hear more examples' }: Props) {
  return (
    <div>
      <ul className="sv2-albums" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {songs.map((song) => (
          <li key={song.title}>
            <a href={song.streamingUrl} target="_blank" rel="noopener noreferrer" className="sv2-tile sv2-album">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="sv2-cover" src={song.artworkUrl} alt="" loading="lazy" />
              <div className="sv2-album-title" style={{ whiteSpace: 'normal' }}>{song.title}</div>
            </a>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: '1.6rem' }}>
        <a className="sv2-link" href={playlistUrl} target="_blank" rel="noopener noreferrer">{moreLabel}</a>
      </div>
    </div>
  );
}
