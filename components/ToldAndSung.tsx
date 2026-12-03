import type { ReactNode } from "react";
import Link from "next/link";
import RevealSection from "@/components/RevealSection";

// "Told and sung" — the home section from the 2026-12-02 mock-up (v4).
// English only for now: the other locales show the same text until it is translated.

type Piece = {
  id: string;
  title: string;
  tagline: string;
  body: string;
  live: string;
  rec: string;
};

const pieces: Piece[] = [
  {
    id: "myths",
    title: "Myths Unplugged",
    tagline: "Norse myth, told and sung.",
    body:
      "The three sisters of fate write every life. I tell how the world was made from fire and ice, and weave in my own: the first song I ever tried to write, and how to live when you know time runs out.",
    live: "About 50 minutes · in Swedish · seven original songs · first told at a festival in Belgium.",
    rec: "An idea being tested: a told-and-sung album written for the ear, with telling and songs on separate tracks so you can skip.",
  },
  {
    id: "fox",
    title: "Fox Fire",
    tagline: "Songs and tales from the north.",
    body:
      "Finnish tales of the eternal singer, with guitar, my own songs and memories from a childhood home on the Ostrobothnian coast. I also question the old myths with today's eyes.",
    live: "About an hour · solo · in Swedish (current script in English) · made in 2024 on commission from a festival in Belgium.",
    rec: "An idea being tested: the same piece retold for headphones, quieter and closer than the room version.",
  },
  {
    id: "bird",
    title: "Freedombird",
    tagline: "A singer can be silenced. A song never.",
    body:
      "A hunter shoots a golden bird for singing, and the song goes on. A bilingual tale where the audience's own voice becomes part of the music, until the whole room is singing.",
    live: "About 60 minutes · German and English; a Swedish–German version is in development · first performed 11 Oct 2026 at a children's book festival in Heidelberg.",
    rec: "This one lives in the room: the audience sings. A recording would need its own shape.",
  },
];

const places = [
  "Amsterdam Storytelling Festival",
  "Storying, Croatia",
  "Zwolle",
  "OASE, Berlin",
  "Tumanyan, Armenia",
  "Alden Biesen, Belgium",
  "Heidelberg",
];


export default function ToldAndSung({ listen }: { listen?: ReactNode }) {
  return (
    <div className="ts-wrap">
      {/* 1 · The shows */}
      <section id="told-and-sung" aria-labelledby="ts-heading" className="ts-section">
        <div className="ts-inner">
          <RevealSection>
            <h2 id="ts-heading" className="ts-h2 font-[family-name:var(--font-cormorant)] font-light">
              Three told-and-sung evenings.
            </h2>
            <p className="body-copy ts-lede">
              A story, told, and the songs that grew out of it. One person, one guitar, in a room with you.
            </p>
          </RevealSection>

          <div className="ts-pieces">
            {pieces.map((p) => (
              <RevealSection key={p.id}>
                <article className="ts-piece">
                  <div className={`ts-poster ts-poster--${p.id}`}>
                    <h3 className="font-[family-name:var(--font-cormorant)] font-light">{p.title}</h3>
                  </div>
                  <div className="ts-pbody">
                    <p className="ts-tagline">{p.tagline}</p>
                    <p className="body-copy ts-pcopy">{p.body}</p>
                    <p className="ts-facts">{p.live}</p>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 2 · Hear a song */}
      {listen}

      {/* 3 · Book */}
      <section id="book" aria-labelledby="ts-book-heading" className="ts-section ts-book">
        <div className="ts-inner ts-book-inner">
          <RevealSection>
            <h2 id="ts-book-heading" className="ts-h2 font-[family-name:var(--font-cormorant)] font-light">
              Book an evening.
            </h2>
            <Link href="/contact" className="ts-btn ts-btn--solid">Send an enquiry</Link>
          </RevealSection>
          <RevealSection>
            <p className="body-copy ts-lede">
              Festivals, theatres, schools, associations, company events and living rooms. Told and sung in 10 countries,
              including {places.slice(0, 4).join(", ")}.
            </p>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
