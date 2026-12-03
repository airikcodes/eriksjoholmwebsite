"use client";

import { useState, type ReactNode } from "react";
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

const who = ["Associations", "Conferences", "Festivals", "Schools", "Company events", "Living rooms"];

export default function ToldAndSung({ listen }: { listen?: ReactNode }) {
  const [mode, setMode] = useState<"live" | "rec">("live");

  return (
    <div className="ts-wrap">
      {/* ── Told and sung ─────────────────────────────────────────────── */}
      <section id="told-and-sung" aria-labelledby="ts-heading" className="ts-section">
        <div className="ts-inner">
          <RevealSection>
            <div className="ts-eyebrow">
              <span className="ts-rule" />
              <p className="eyebrow-label" style={{ color: "var(--accent-ink)" }}>Told and sung</p>
            </div>
            <h2 id="ts-heading" className="ts-h2 font-[family-name:var(--font-cormorant)] font-light">
              Every song comes with its telling.
            </h2>
            <p className="body-copy ts-lede">
              A piece is the telling and the songs that grew out of it, kept together. You can sit in the room for it,
              or take it home and listen alone. Same piece, two distances.
            </p>
            <div className="ts-modes" role="group" aria-label="Choose how to enter">
              <button type="button" aria-pressed={mode === "live"} onClick={() => setMode("live")}>In a room</button>
              <button type="button" aria-pressed={mode === "rec"} onClick={() => setMode("rec")}>In your ears</button>
            </div>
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
                    <p className="body-copy">{p.body}</p>
                    {mode === "live" ? (
                      <>
                        <p className="ts-facts"><b>Live:</b> {p.live}</p>
                        <Link href="/contact" className="ts-btn ts-btn--solid">Book this evening</Link>
                      </>
                    ) : (
                      <>
                        <p className="ts-facts"><b>Recorded:</b> {p.rec}</p>
                        <a href="#mailing-list" className="ts-btn">Tell me when it exists</a>
                      </>
                    )}
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Listen (the jukebox), passed in from the page ───────────── */}
      {listen}

      {/* ── On stage ──────────────────────────────────────────────────── */}
      <section id="on-stage" aria-labelledby="ts-stage-heading" className="ts-section ts-section--alt">
        <div className="ts-inner">
          <RevealSection>
            <div className="ts-eyebrow">
              <span className="ts-rule" />
              <p className="eyebrow-label" style={{ color: "var(--accent-ink)" }}>On stage</p>
            </div>
            <p className="ts-big font-[family-name:var(--font-cormorant)] font-light">10 countries</p>
            <h2 id="ts-stage-heading" className="ts-h2 ts-h2--small font-[family-name:var(--font-cormorant)] font-light">
              Told and sung at festivals, in theatres, living rooms and schools.
            </h2>
            <ul className="ts-places" aria-label="Some places">
              {places.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </RevealSection>
        </div>
      </section>

      {/* ── Book ──────────────────────────────────────────────────────── */}
      <section id="book" aria-labelledby="ts-book-heading" className="ts-section">
        <div className="ts-inner">
          <RevealSection>
            <div className="ts-eyebrow">
              <span className="ts-rule" />
              <p className="eyebrow-label" style={{ color: "var(--accent-ink)" }}>Book</p>
            </div>
            <h2 id="ts-book-heading" className="ts-h2 font-[family-name:var(--font-cormorant)] font-light">
              Book a told-and-sung evening.
            </h2>
            <p className="body-copy ts-lede">
              For associations, conferences, festivals, schools and company events. One person, one guitar, a telling and
              its songs, shaped around the people in the room.
            </p>
            <ul className="ts-places" aria-label="Who this is for">
              {who.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <Link href="/contact" className="ts-btn ts-btn--solid" style={{ marginTop: "2rem" }}>Send an enquiry</Link>
          </RevealSection>
        </div>
      </section>
    </div>
  );
}
