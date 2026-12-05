import { Architects_Daughter } from "next/font/google";

// The hero text writes itself, letter by letter, in a handwriting face (pure CSS animation, no timers).
// Stand-in for Erik's own handwriting: the portfolio's HandWritten component can replace it later.

const hand = Architects_Daughter({ weight: "400", subsets: ["latin"], display: "swap" });

type Block = { cls: string; text: string; em?: string };

const blocks: Block[] = [
  { cls: "hw-n", text: "Erik Sjöholm" },
];

const PER_CHAR = 0.048; // seconds per letter
const PAUSE = 0.55; // seconds between blocks
const START = 0.9;

export default function HeroWriting() {
  let t = START;
  const out = blocks.map((b, bi) => {
    const parts: { text: string; em: boolean }[] = [{ text: b.text, em: false }];
    if (b.em) parts.push({ text: b.em, em: true });
    const words: { w: string; em: boolean }[] = [];
    parts.forEach((p) => p.text.split(" ").forEach((w) => words.push({ w, em: p.em })));
    const el = (
      <p key={bi} className={`hw-line ${b.cls}`} aria-hidden="true">
        {words.map((wd, wi) => (
          <span key={wi} className={`hw-w${wd.em ? " hw-em" : ""}`}>
            {Array.from(wd.w + " ").map((ch, ci) => {
              const d = t;
              t += PER_CHAR;
              return (
                <span key={ci} className="hw-c" style={{ animationDelay: `${d.toFixed(2)}s` }}>
                  {ch}
                </span>
              );
            })}
          </span>
        ))}
      </p>
    );
    // eslint-disable-next-line react-hooks/immutability -- intentional browser API write (location / local timer variable), not React state
    t += PAUSE;
    return el;
  });

  return (
    <h1 className={`hero-writing ${hand.className}`}>
      <span className="hw-sr">
        {blocks.map((b) => (b.em ? `${b.text} ${b.em}` : b.text)).join(" ")}
      </span>
      {out}
    </h1>
  );
}
