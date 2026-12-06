import Image from "next/image";
import { CONCERT_FORMATS } from "@/data/concertFormats";

/* Concerts page body below the filter (server component): "The set" in Erik's words, then a compact explainer of the four lineups.
   The concept filter and posters are components/ConcertConfigurator.tsx. Strings: dictionaries ui.concerts. */

type Ui = {
  formatsHeading: string; lineupsIntro: string; setHeading: string; setText: string;
  formats: Record<string, string>;
};

const CSS = `
.cl-h { font-family: var(--font-cormorant); font-weight: 300; font-size: clamp(1.6rem, 4vw, 2.4rem); line-height: 1.1; color: var(--color-ink-primary); }
.cl-fmts { list-style: none; margin: 1.5rem 0 0; padding: 0; border-top: 1px solid rgba(var(--fg-rgb),0.1); }
.cl-fmt { display: grid; grid-template-columns: 6rem minmax(0, 1fr); gap: 1.25rem; align-items: center; padding: 0.9rem 0; border-bottom: 1px solid rgba(var(--fg-rgb),0.1); scroll-margin-top: 6rem; }
.cl-thumb { width: 6rem; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 3px; background: #16130f; }
.cl-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.cl-fname { font-family: var(--font-cormorant); font-weight: 400; font-size: clamp(1.2rem, 2.2vw, 1.4rem); line-height: 1.15; color: var(--color-ink-primary); }
.cl-fdesc { font-family: var(--font-inter); font-size: 0.95rem; line-height: 1.7; color: var(--color-ink-body); margin-top: 0.35rem; max-width: 56ch; }
@media (max-width: 640px) {
  .cl-fmt { grid-template-columns: 4.5rem minmax(0, 1fr); gap: 0.9rem; }
  .cl-thumb { width: 4.5rem; }
}
`;


/* "The set": rendered inside the concerts section of the page (passed to ConcertConfigurator as afterConcerts). */
export function ConcertSet({ ui }: { ui: Ui }) {
  return (
    <>
      <style>{CSS}</style>
      <section aria-labelledby="cl-set" style={{ paddingTop: "3.5rem" }}>
        <h3 id="cl-set" className="cl-h">{ui.setHeading}</h3>
        {/* DRAFT for Erik: Erik's own words, lightly tidied */}
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "1rem", color: "var(--color-ink-body)", lineHeight: 1.9, maxWidth: "50ch", marginTop: "0.9rem" }}>{ui.setText}</p>
      </section>
    </>
  );
}

/* "Who comes with me": the four lineups, with one line saying the lineup follows the moment. */
export default function ConcertList({ ui }: { ui: Ui }) {
  return (
    <>
      <style>{CSS}</style>

      <section aria-labelledby="cl-formats" style={{ paddingBottom: "3rem" }}>
        <h2 id="cl-formats" className="cl-h">{ui.formatsHeading}</h2>
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "1rem", color: "var(--color-ink-body)", lineHeight: 1.75, maxWidth: "50ch", marginTop: "0.9rem" }}>{ui.lineupsIntro}</p>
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
