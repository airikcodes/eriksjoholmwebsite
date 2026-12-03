import { Cormorant_Garamond } from "next/font/google";

// The hero name in a serif close to the classic ERIK|SJØHOLM wordmark (text, so it scales and stays crisp).
const serif = Cormorant_Garamond({ weight: ["500", "600"], subsets: ["latin", "latin-ext"], display: "swap" });

export default function HeroName() {
  return (
    <h1 className={`hero-name ${serif.className}`}>
      <span className="hw-sr">Erik Sjöholm</span>
      <span aria-hidden="true" className="hero-name-text">
        ERIK<span className="hero-name-bar" />SJØHOLM
      </span>
    </h1>
  );
}
