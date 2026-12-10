import type { FeaturedCustomSong } from '@/data/customSongs';

interface Props {
  songs: FeaturedCustomSong[];
  playlistUrl: string;
  moreLabel?: string;
  heading?: string;
  intro?: string;
  steps?: string[];
  examplesLabel?: string;
}

/* The custom-song tab of the booking sheet: what it is, how it works in three steps, then example songs as cover-art tiles
   (each opens its streaming page in a new tab) and a link to more. Self-contained styles: this tab is rendered on the Contact page,
   where the .sv2-* classes of the Songs page are not loaded. */
export default function CustomSongPlayer({ songs, playlistUrl, moreLabel = 'Hear more examples', heading, intro, steps, examplesLabel }: Props) {
  return (
    <div className="cs-wrap">
      <style>{`
.cs-wrap{padding:.5rem 0 0}
.cs-wrap h3{font-family:var(--font-inter);font-weight:600;font-size:clamp(1.25rem,3.4vw,1.6rem);line-height:1.2;margin:0 0 .6rem;color:var(--color-ink-primary)}
.cs-intro{font-family:var(--font-inter);font-size:1rem;line-height:1.7;color:var(--color-ink-body);margin:0 0 1.8rem;max-width:56ch}
.cs-steps{list-style:none;margin:0 0 2.6rem;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.5rem}
.cs-steps li{border-top:1px solid rgba(var(--fg-rgb),.2);padding-top:.8rem;font-family:var(--font-inter);font-size:.95rem;line-height:1.6;color:var(--color-ink-body)}
.cs-steps b{display:block;font-weight:600;font-size:.72rem;letter-spacing:.2em;color:var(--color-ink-primary);margin-bottom:.4rem}
.cs-eyebrow{font-family:var(--font-inter);font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;color:var(--color-ink-body);margin:0 0 1rem}
.cs-tiles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.5rem}
.cs-tile{display:block;text-decoration:none;color:inherit}
.cs-tile img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover;background:#fff;transition:opacity .2s ease}
.cs-tile:hover img{opacity:.88}
.cs-tile span{display:block;margin-top:.6rem;font-family:var(--font-inter);font-size:.95rem;line-height:1.35;color:var(--color-ink-primary)}
.cs-more{display:inline-block;margin-top:1.6rem;font-family:var(--font-inter);font-size:.85rem;color:#111;text-decoration:underline;text-underline-offset:3px}
@media (max-width:640px){.cs-steps{grid-template-columns:1fr;gap:1rem}.cs-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}}
`}</style>
      {heading && <h3>{heading}</h3>}
      {intro && <p className="cs-intro">{intro}</p>}
      {steps && steps.length > 0 && (
        <ol className="cs-steps">
          {steps.map((s, i) => (<li key={i}><b>{String(i + 1).padStart(2, '0')}</b>{s}</li>))}
        </ol>
      )}
      {examplesLabel && <p className="cs-eyebrow">{examplesLabel}</p>}
      <ul className="cs-tiles">
        {songs.map((song) => (
          <li key={song.title}>
            <a href={song.streamingUrl} target="_blank" rel="noopener noreferrer" className="cs-tile">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={song.artworkUrl} alt="" loading="lazy" />
              <span>{song.title}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="cs-more" href={playlistUrl} target="_blank" rel="noopener noreferrer">{moreLabel}</a>
    </div>
  );
}
