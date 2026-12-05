import Image from "next/image";
import Link from "next/link";
import { CONCERT_CONCEPTS, CONCERT_FORMATS } from "@/data/concertFormats";

/* Concerts page body below the configurator (server component): (1) five concept posters ("browse ideas"), then (2) a compact explainer of the four lineups. The guided configurator sits above (components/ConcertConfigurator.tsx).
   Posters: (Christmas, Valentine's, Living room, Summer garden evening, Wedding gig).
   Booking prefill: links go to the home booking sheet, /<locale>?concept=<id>&format=<format>#book-concert[-<format>],
   which components/BookingConversation.tsx reads (message starts with e.g. "Duo, Christmas concert"; format select preselected).
   Posters without a photo (concept.photo missing) show a typographic fallback. Layout: every poster is the same portrait card, 3 per row (second row of 2 left-aligned);
   on phones a snap-scroll row. Strings: dictionaries ui.concerts. */

type Ui = {
  formatsHeading: string; conceptsHeading: string; worksAs: string; setHeading: string; setText: string; bookConcert: string;
  formats: Record<string, string>;
  concepts: Record<string, { name: string; text: string; alt?: string }>;
};

const CSS = `
.cl-h { font-family: var(--font-cormorant); font-weight: 300; font-size: clamp(1.6rem, 4vw, 2.4rem); line-height: 1.1; color: var(--color-ink-primary); }
.cl-btn { display: inline-block; font-family: var(--font-inter); font-size: 0.75rem; letter-spacing: 0.25em; text-transform: uppercase; color: var(--accent-ink); border: 1px solid var(--accent-ink); padding: 0.85rem 1.6rem; transition: background-color 200ms, color 200ms; }
.cl-btn:hover, .cl-btn:focus-visible { background: var(--accent-ink); color: var(--page-solid); outline: none; }
.cl-fmts { list-style: none; margin: 1.5rem 0 0; padding: 0; border-top: 1px solid rgba(var(--fg-rgb),0.1); }
.cl-fmt { display: grid; grid-template-columns: 6rem minmax(0, 1fr); gap: 1.25rem; align-items: center; padding: 0.9rem 0; border-bottom: 1px solid rgba(var(--fg-rgb),0.1); scroll-margin-top: 6rem; }
.cl-thumb { width: 6rem; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 3px; background: #16130f; }
.cl-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.cl-fname { font-family: var(--font-cormorant); font-weight: 400; font-size: clamp(1.2rem, 2.2vw, 1.4rem); line-height: 1.15; color: var(--color-ink-primary); }
.cl-fdesc { font-family: var(--font-inter); font-size: 0.95rem; line-height: 1.7; color: var(--color-ink-body); margin-top: 0.35rem; max-width: 56ch; }
.cl-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 3rem 1.75rem; margin-top: 2rem; }
.cl-card { grid-column: span 2; display: flex; flex-direction: column; min-width: 0; }
.cl-img { position: relative; overflow: hidden; border-radius: 3px; aspect-ratio: 4 / 5; background: #16130f; box-shadow: 0 14px 34px rgba(0,0,0,0.4); }
.cl-img img { display: block; width: 100%; height: 100%; object-fit: cover; }
.cl-fallback { display: flex; align-items: center; justify-content: center; padding: 2rem; text-align: center; background: radial-gradient(ellipse at 50% 35%, #2a2318 0%, #16130f 70%); color: #f3ead8; font-family: var(--font-cormorant); font-weight: 300; font-size: clamp(1.8rem, 3.4vw, 2.6rem); line-height: 1.1; }
.cl-ctitle { font-family: var(--font-cormorant); font-weight: 400; font-size: clamp(1.5rem, 2.8vw, 1.9rem); line-height: 1.15; color: var(--color-ink-primary); margin-top: 1.1rem; }
.cl-ctext { font-family: var(--font-inter); font-size: 0.95rem; line-height: 1.75; color: var(--color-ink-body); margin-top: 0.5rem; max-width: 46ch; }
.cl-songs { font-family: var(--font-inter); font-size: 0.85rem; line-height: 1.6; color: var(--color-ink-body); margin-top: 0.6rem; }
.cl-works { font-family: var(--font-inter); font-size: 0.85rem; line-height: 1.7; color: var(--color-ink-body); margin-top: 0.75rem; }
.cl-works b { font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; font-size: 0.75rem; margin-right: 0.35rem; }
.cl-works a { text-decoration: underline; text-underline-offset: 3px; margin-right: 0.15rem; }
.cl-works a:hover, .cl-works a:focus-visible { color: var(--accent-ink); outline: none; }
.cl-card .cl-btn { align-self: flex-start; margin-top: 1.25rem; }
@media (max-width: 640px) {
  .cl-fmt { grid-template-columns: 4.5rem minmax(0, 1fr); gap: 0.9rem; }
  .cl-thumb { width: 4.5rem; }
  .cl-grid { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 1.1rem; margin-left: -1.5rem; margin-right: -1.5rem; padding: 0 1.5rem 1.25rem; scrollbar-width: none; }
  .cl-grid::-webkit-scrollbar { display: none; }
  .cl-card { flex: 0 0 78%; scroll-snap-align: start; }
}
`;

const shortName = (n: string) => n.replace(/^Erik Sjøholm\s+/, "");
const home = (locale: string) => `/${locale}`;

export default function ConcertList({ locale, ui }: { locale: string; ui: Ui }) {
  return (
    <>
      <style>{CSS}</style>

      <section aria-labelledby="cl-concepts" style={{ paddingBottom: "4rem" }}>
        <h2 id="cl-concepts" className="cl-h">{ui.conceptsHeading}</h2>
        <div className="cl-grid">
          {CONCERT_CONCEPTS.map((c) => {
            const txt = ui.concepts[c.id];
            if (!txt) return null;
            return (
              <article key={c.id} className="cl-card" aria-label={txt.name}>
                {c.photo ? (
                  <div className="cl-img">
                    <Image src={c.photo.src} alt={txt.alt ?? c.photo.alt} width={c.photo.w} height={c.photo.h} sizes="(min-width: 641px) 40vw, 78vw" style={{ objectPosition: c.photo.pos }} />
                  </div>
                ) : (
                  /* NEEDS PHOTO: typographic poster until a real photo exists */
                  <div className="cl-img cl-fallback" aria-hidden="true">{txt.name}</div>
                )}
                <h3 className="cl-ctitle">{txt.name}</h3>
                <p className="cl-ctext">{txt.text}</p>
                {c.songs && c.songs.length > 0 && <p className="cl-songs">{c.songs.join(" · ")}</p>}
                <p className="cl-works">
                  <b>{ui.worksAs}</b>
                  {c.works.map((id, i) => {
                    const f = CONCERT_FORMATS.find((x) => x.id === id);
                    if (!f) return null;
                    return (
                      <span key={id}>
                        <Link href={`${home(locale)}?concept=${c.id}&format=${id}#book-concert-${id}`}>{shortName(f.name)}</Link>
                        {i < c.works.length - 1 ? ", " : ""}
                      </span>
                    );
                  })}
                </p>
                <Link className="cl-btn" href={`${home(locale)}?concept=${c.id}#book-concert`}>{ui.bookConcert}</Link>
              </article>
            );
          })}
        </div>
      </section>
      <section aria-labelledby="cl-set" style={{ paddingBottom: "4rem" }}>
        <h2 id="cl-set" className="cl-h">{ui.setHeading}</h2>
        {/* DRAFT for Erik: Erik's own words, lightly tidied */}
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "1rem", color: "var(--color-ink-body)", lineHeight: 1.9, maxWidth: "50ch", marginTop: "0.9rem" }}>{ui.setText}</p>
      </section>

      <section aria-labelledby="cl-formats" style={{ paddingBottom: "3rem" }}>
        <h2 id="cl-formats" className="cl-h">{ui.formatsHeading}</h2>
        <ul className="cl-fmts">
          {CONCERT_FORMATS.map((f) => (
            <li key={f.id} id={f.id} className="cl-fmt">
              <div className="cl-thumb">
                {f.cover && <Image src={f.cover.src} alt="" width={f.cover.w} height={f.cover.h} sizes="96px" style={{ objectPosition: f.cover.pos }} />}
              </div>
              <div>
                <h3 className="cl-fname">{f.name}</h3>
                <p className="cl-fdesc">{ui.formats[f.id] ?? f.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
