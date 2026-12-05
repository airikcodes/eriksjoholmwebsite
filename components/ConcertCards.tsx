import Image from "next/image";
import Link from "next/link";
import { CONCERT_FORMATS } from "@/data/concertFormats";

/* Poster cards for the four concert formats, in the same style as the Storytelling cards (components/ShowWindow.tsx):
   tall dark portrait card, photo fills it (object-fit: cover, per-card focal point), title in white over a bottom gradient,
   short line under the card, hover lift (.conc-cover / .conc-ov / .conc-tag live in globals.css and are reused here).
   A card links to the booking preselect on the home page: /<locale>#book-concert-<format> (read by components/BookingConversation.tsx).
   Only the 4-column grid is defined here (inline <style>), so Storytelling is untouched. */

const CARD: React.CSSProperties = { aspectRatio: "800 / 1192", background: "#16130f", containerType: "inline-size" };
// One line each: the title shrinks only as far as its length needs (same rule as ShowWindow).
const titleStyle = (t: string): React.CSSProperties => ({ whiteSpace: "nowrap", fontSize: `min(clamp(1.25rem, 2.1vw, 1.7rem), calc((100cqw - 2.2rem) / ${(t.length * 0.48).toFixed(2)}))` });

const CSS = `
.cc-fan { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(1.1rem, 2.5vw, 2rem); align-items: start; width: 100%; }
.cc-fan .conc-cover { position: relative; display: block; overflow: hidden; border-radius: 3px; color: #fff; text-align: left; box-shadow: 0 14px 34px rgba(0,0,0,0.45); transition: transform 280ms ease, box-shadow 280ms ease; }
.cc-fan .conc-cover:hover, .cc-fan .conc-cover:focus-visible { transform: translateY(-10px); box-shadow: 0 22px 46px rgba(0,0,0,0.55); outline: none; }
.cc-fan .conc-cover:focus-visible { box-shadow: 0 0 0 2px #E8B54D, 0 22px 46px rgba(0,0,0,0.55); }
.cc-fan .conc-tag { max-width: 38ch; margin: 0.75rem auto 0; text-align: center; }
@media (max-width: 900px) { .cc-fan { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: clamp(1.8rem, 4vw, 2.8rem); } }
@media (prefers-reduced-motion: reduce) { .cc-fan .conc-cover { transition: none; } }
`;

export default function ConcertCards({ locale }: { locale: string }) {
  return (
    <div className="bk-shows">
      <style>{CSS}</style>
      <div className="cc-fan">
        {CONCERT_FORMATS.map((f) => (
          <article key={f.id} className="conc-show" aria-label={f.name}>
            <Link href={`/${locale}#book-concert-${f.id}`} className={`conc-cover conc-cover--${f.id}`} aria-label={`${f.name}: book`} title={f.name} style={CARD}>
              {f.cover ? (
                <Image
                  src={f.cover.src}
                  alt=""
                  width={f.cover.w}
                  height={f.cover.h}
                  sizes="(min-width: 1240px) 290px, (min-width: 901px) 22vw, 45vw"
                  style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: f.cover.pos }}
                />
              ) : null /* DRAFT for Erik: trio photos pending (card stays a dark card until Erik supplies pictures) */}
              <span className="conc-ov" aria-hidden="true"><strong style={titleStyle(f.name)}>{f.name}</strong></span>
            </Link>
            {f.description && <p className="conc-tag">{f.description}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
