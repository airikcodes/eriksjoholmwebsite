// Credit/meta lines in data/works.ts are written in English ("with Mistasy · Swedish"). This translates the few fixed words
// in them (the connector "with", language names, version labels); names, album and project titles stay untouched.
type Words = { with: string; Swedish: string; English: string; Italian: string; Pop: string; Acoustic: string; Alternative: string; Version: string };

const W: Record<string, Words> = {
  en: { with: "with", Swedish: "Swedish", English: "English", Italian: "Italian", Pop: "Pop", Acoustic: "Acoustic", Alternative: "Alternative", Version: "Version" },
  sv: { with: "med", Swedish: "svenska", English: "engelska", Italian: "italienska", Pop: "Pop", Acoustic: "Akustisk", Alternative: "Alternativ", Version: "version" },
  de: { with: "mit", Swedish: "Schwedisch", English: "Englisch", Italian: "Italienisch", Pop: "Pop", Acoustic: "Akustik", Alternative: "Alternative", Version: "Version" },
  fi: { with: "yhdessä:", Swedish: "ruotsi", English: "englanti", Italian: "italia", Pop: "Pop", Acoustic: "Akustinen", Alternative: "Vaihtoehtoinen", Version: "versio" },
  fr: { with: "avec", Swedish: "suédois", English: "anglais", Italian: "italien", Pop: "Version pop", Acoustic: "Version acoustique", Alternative: "Version alternative", Version: "" },
  it: { with: "con", Swedish: "svedese", English: "inglese", Italian: "italiano", Pop: "Versione pop", Acoustic: "Versione acustica", Alternative: "Versione alternativa", Version: "" },
  es: { with: "con", Swedish: "sueco", English: "inglés", Italian: "italiano", Pop: "Versión pop", Acoustic: "Versión acústica", Alternative: "Versión alternativa", Version: "" },
  pt: { with: "com", Swedish: "sueco", English: "inglês", Italian: "italiano", Pop: "Versão pop", Acoustic: "Versão acústica", Alternative: "Versão alternativa", Version: "" },
};

export function localizeMeta(meta: string | undefined, locale: string): string | undefined {
  if (!meta || locale === "en") return meta;
  const w = W[locale];
  if (!w) return meta;
  const ver = (p: string) => (/^(Pop|Acoustic|Alternative) Version$/.test(p) ? (() => {
    const k = p.split(" ")[0] as "Pop" | "Acoustic" | "Alternative";
    return w.Version ? `${w[k]} ${w.Version}` : w[k];
  })() : p);
  return meta.split(" · ").map((part) => {
    let p = ver(part.trim());
    if (p === "Italian / English") return `${w.Italian} / ${w.English}`;
    if (p === "Swedish") return w.Swedish;
    if (p.startsWith("with ")) p = `${w.with} ${p.slice(5)}`;
    return p;
  }).join(" · ");
}
