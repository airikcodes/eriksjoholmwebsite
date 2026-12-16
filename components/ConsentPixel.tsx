"use client";

import { useEffect, useState } from "react";

import { KEY, loadPixel, setConsent } from "@/lib/meta-consent";

const TEXT: Record<string, { q: string; no: string; yes: string }> = {
  en: { q: "May I load a Meta Pixel and a heatmap tool to measure my ads and see which links get tapped? Nothing is loaded unless you say yes.", no: "No thanks", yes: "Accept" },
  de: { q: "Darf ich ein Meta-Pixel und ein Heatmap-Tool laden, um meine Anzeigen zu messen und zu sehen, welche Links angetippt werden? Ohne dein Ja wird nichts geladen.", no: "Nein danke", yes: "Akzeptieren" },
  es: { q: "¿Puedo cargar un píxel de Meta y una herramienta de mapas de calor para medir mis anuncios y ver qué enlaces se pulsan? No se carga nada sin tu consentimiento.", no: "No, gracias", yes: "Aceptar" },
  sv: { q: "Får jag ladda en Meta-pixel och ett värmekartsverktyg för att mäta mina annonser och se vilka länkar som trycks på? Inget laddas utan ditt ja.", no: "Nej tack", yes: "Godkänn" },
  fi: { q: "Saanko ladata Meta-pikselin ja lämpökarttatyökalun mainosteni mittaamiseen ja nähdäkseni, mitä linkkejä napautetaan? Mitään ei ladata ilman suostumustasi.", no: "Ei kiitos", yes: "Hyväksy" },
  it: { q: "Posso caricare un Meta Pixel e uno strumento di heatmap per misurare i miei annunci e vedere quali link vengono toccati? Non viene caricato nulla senza il tuo consenso.", no: "No grazie", yes: "Accetta" },
  fr: { q: "Puis-je charger un pixel Meta et un outil de carte de chaleur pour mesurer mes annonces et voir quels liens sont touchés ? Rien n’est chargé sans votre accord.", no: "Non merci", yes: "Accepter" },
  pt: { q: "Posso carregar um pixel da Meta e uma ferramenta de mapa de calor para medir os meus anúncios e ver que ligações são tocadas? Nada é carregado sem o seu consentimento.", no: "Não, obrigado", yes: "Aceitar" },
};

/**
 * Meta Pixel behind a consent choice. Nothing is loaded or stored with Meta
 * until the visitor accepts; "No thanks" is remembered and the banner stays away.
 */
export default function ConsentPixel({ lang }: { lang: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // Local dev only: no banner, no pixel (add ?consent-test to the address to see the banner). NODE_ENV is "production" on Vercel (staging + main).
    if (process.env.NODE_ENV === "development" && !window.location.search.includes("consent-test")) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    if (saved === "yes") { loadPixel(); return; } // loadPixel also loads the heatmap tag
    if (saved === "no") return;
    // Campaign landing page: the choice is built into the page itself (SmartLink), so no pop-up here.
    if (window.location.pathname.includes("/listen")) return;
    // Not asked yet: the question comes up only once the visitor has scrolled past the first screen (the hero), not on arrival.
    const check = () => {
      if (window.scrollY > window.innerHeight * 0.75) {
        window.removeEventListener("scroll", check);
        setShown(true);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => window.removeEventListener("scroll", check);
  }, []);

  function choose(value: "yes" | "no") {
    setConsent(value);
    setShown(false);
  }

  if (!shown) return null;

  const t = TEXT[lang] ?? TEXT.en;
  return (
    <div className="consent" role="dialog" aria-label="Cookies">
      <p className="consent__text">{t.q}</p>
      <div className="consent__actions">
        <button type="button" className="consent__btn" onClick={() => choose("no")}>
          {t.no}
        </button>
        <button type="button" className="consent__btn consent__btn--yes" onClick={() => choose("yes")}>
          {t.yes}
        </button>
      </div>
    </div>
  );
}
