import { Cormorant_Garamond } from "next/font/google";

// The hero name in a serif close to the classic ERIK|SJØHOLM wordmark (text, so it scales and stays crisp).
const serif = Cormorant_Garamond({ weight: ["600", "700"], subsets: ["latin", "latin-ext"], display: "swap" });

export default function HeroName() {
  return (
    <h1 className={`hero-name ${serif.className}`}>
      {/* narrow phones: the wordmark keeps at least ~1rem of air on both sides (the global minimum 2.8rem filled a 360px screen edge to edge) */}
      <style>{`@media (max-width:430px){.hero-name-text{font-size:min(2.8rem,11.8vw)!important;letter-spacing:.05em!important}}`}</style>
      <span className="hw-sr">Erik Sjöholm</span>
      <span aria-hidden="true" className="hero-name-text">
        ERIK SJØHOLM
      </span>
    </h1>
  );
}
