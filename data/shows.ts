// Show pages (/stories/[slug]). To add a show: add one entry to SHOW_PAGES (content from the show's own material only),
// and add its id to SHOW_PAGE_SLUGS (ids match components/ShowWindow.tsx) so the Stories list links to it.
// Show-specific copy is English, with optional per-locale translations in `i18n` (English is the fallback for any missing field).
// Entries with `placeholder: true` are placeholder pages: noindex, out of the sitemap, and every field listed in
// `placeholderFields` is still to be written. Remove `placeholder` (and fill those fields) when the real text is in.
// Source for GLENN: storyteller.eriksjoholm.com (content only; the page itself is built natively here).

import { SHOW_BYLINES } from "./showBylines";
import { SHOW_I18N } from "./showsI18n";

export type ShowPhoto = { src: string; alt: string; width?: number; height?: number };   // width/height: the real pixel size of the file
export type ShowRiderRow = { label: "format" | "duration" | "language" | "stage" | "lighting" | "sound"; value: string };
export type ShowLocale = "sv" | "de" | "fi" | "pt" | "it" | "fr" | "es";

/** Translatable show copy. Arrays are positional (quotes/riderValues/photoAlts follow the English entries). Names, venues and the mailto subject stay as they are. */
export type ShowCopy = {
  kind?: string; tagline?: string; intro?: string; facts?: string; lead?: string;
  about?: string[]; quotes?: string[]; tourText?: string; riderValues?: string[]; riderNote?: string;
  bookingHeading?: string; bookingText?: string; heroAlt?: string; photoAlts?: string[];
  songNotes?: string[]; creditRoles?: string[]; audience?: string; trailerTitle?: string; secondVideoTitle?: string; figureCaption?: string;
};

export type ShowPage = {
  slug: string;
  title: string;
  kind?: string;                // eyebrow above the title
  byline?: string;              // who is on the show (data/showBylines.ts): main teller first
  tagline?: string;
  intro?: string;
  facts?: string;               // one line of key facts
  heroImage: string;
  heroAlt: string;
  captionKey?: string;          // key in dictionaries `book` with the show's one-line caption (shown when there is no `lead`)
  lead?: string;                // first line of the show text
  about: string[];              // paragraphs
  trailerYoutubeId?: string;
  trailerTitle?: string;
  quotes: { text: string; name: string }[];
  tourText?: string;
  venues: string[];
  photos: ShowPhoto[];
  rider: ShowRiderRow[];
  riderNote?: string;
  riderFigure?: { src: string; alt: string; caption: string; width: number; height: number };   // small figure under the rider rows (e.g. a stage plan)
  bookingHeading?: string;
  bookingText: string;
  bookingEmail: string;
  bookingSubject: string;       // used as the mailto subject (stays in English)
  placeholder?: boolean;
  placeholderFields?: string[]; // what still needs real content (placeholder pages only)
  cover?: { src: string; alt: string; width: number; height: number };   // shown whole at the top of the page
  songs?: { title: string; note?: string }[];
  songsNote?: string;
  credits?: { role: string; name: string }[];
  audience?: string;            // one line, shown in the practical block
  secondVideo?: { youtubeId: string; title: string };
  photoCredit?: string;         // photographer, shown as "Photo: <name>" on the show page and card (Silaba: Nichon Glerum, Oerol 2021)
  archive?: boolean;            // archive page: no booking block, not in the Stories list or the booking sheet
  i18n?: Partial<Record<ShowLocale, ShowCopy>>;
};

export const SHOW_PAGES: ShowPage[] = [
  {
    slug: "glenn",
    title: "GLENN",
    byline: SHOW_BYLINES.glenn,
    kind: "A storytelling concert by Erik Sjøholm",
    tagline: "The Things We Don\u2019t Speak About",
    intro: "One performer, personal stories and original songs. A solo concert about inheritance, grief and what families leave unsaid.",
    facts: "Solo concert \u00b7 60 minutes \u00b7 English or Swedish \u00b7 Ages 16+",
    heroImage: "/images/shows/glenn/glenn-promo.jpg",
    heroAlt: "Two faces emerging from darkness \u2014 promotional image for the storytelling concert GLENN",
    lead: "A storytelling concert born on the day Erik Sj\u00f8holm came into the world, and his uncle Glenn left it.",
    about: [
      "Imagine a world blanketed in snow, where light and darkness dance on the edge of silence. That is where Erik was born, and on that very day his uncle Glenn took his own life, leaving behind a legacy of grief, questions and unspoken stories.",
      "In this concert, Erik digs beneath the snow and ice, uncovering fragments of his family\u2019s unspoken mythology. Through raw personal stories and original songs, in the tradition of Damien Rice, Glen Hansard and Jeff Buckley, he takes you into loss, self-discovery and the search for meaning.",
      "Co-written and directed with Raphael Rodan, with visual design and co-authorship by Mey Rahimi. Premiered at the Amsterdam Storytelling Festival in Amsterdam. Partly funded by Svenska Kulturfonden.",
    ],
    trailerYoutubeId: "L44DV_sT-Qw",
    trailerTitle: "GLENN \u2014 trailer",
    quotes: [
      { text: "Goose bumps from beginning to end. Your openness is such a gift.", name: "Marielle D\u00fagdam, Amsterdam" },
      { text: "It was really impressive. Your voice as well as the show are so beautiful. I\u2019m truly speechless.", name: "Femke, T\u00fcssenland Festival, Zwolle" },
      { text: "Your show was the best end of this day. Thank you for your courage and your honesty. Your beautiful songs touched my heart.", name: "Evelyn, W\u00e4hringe Wohnzimmer, Vienna" },
    ],
    tourText: "Erik trained at Amsterdam\u2019s Mezrab Storytelling School (2020\u201321) and has performed at festivals in ten countries. Most recently: GLENN at Erz\u00e4hlb\u00fchne, Berlin, October 2025.",
    venues: [
      "Amsterdam Storytelling Festival", "Storying Festival, Zagreb", "Tumanyan International Storytelling Festival, Armenia",
      "Tussenland Storytelling Festival, Zwolle", "Story Oase, Berlin", "Oerol Festival", "Berättarfestivalen, Skellefteå",
      "D\u00fan Laoghaire Storytelling Festival", "Pannon Storyfest, Hungary", "Alden Biesen, Belgium", "Arbogast folk festival",
    ],
    photos: [
      { src: "/images/shows/glenn/amsterdam-silaba.jpg", alt: "Performing at the Amsterdam Storytelling Festival" },
      { src: "/images/shows/glenn/mezrab.jpg", alt: "Performing with guitar to a seated audience at Mezrab, Amsterdam" },
      { src: "/images/shows/glenn/croatia-storying.jpg", alt: "Performing at the Storying festival in Croatia" },
      { src: "/images/stories/glenn/one-pager.jpg", alt: "GLENN one-page presentation: title, short description and credits", width: 1414, height: 2000 },   // DRAFT for Erik: it shows a phone number, email and the old address eriksjoholm.com/glenn
    ],
    rider: [
      { label: "format", value: "Solo performance, one performer on stage" },
      { label: "duration", value: "60 minutes" },
      { label: "language", value: "English or Swedish, specified at booking" },
      { label: "stage", value: "Minimum 3m \u00d7 3m" },
      { label: "lighting", value: "Basic stage lighting with spotlight capability" },
      { label: "sound", value: "PA system for vocals and acoustic guitar" },
    ],
    riderNote: "Full technical rider and press kit on request.",
    bookingHeading: "Bring GLENN to your stage.",
    bookingText: "Write with your venue, dates and audience, and ask for the press kit and technical rider.",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: GLENN",
    i18n: {
          "sv": {
                "kind": "En berättarkonsert av Erik Sjøholm",
                "tagline": "Det vi inte talar om",
                "intro": "En ensam artist på scen, personliga berättelser och egna låtar. En solokonsert om arv, sorg och det som familjer lämnar osagt.",
                "facts": "Soloföreställning · 60 minuter · engelska eller svenska · Från 16 år",
                "lead": "En berättarkonsert född den dag Erik Sjøholm kom till världen och hans farbror Glenn lämnade den.",
                "about": [
                      "Föreställ dig en värld täckt av snö, där ljus och mörker dansar vid tystnadens rand. Det är där Erik föddes, och just den dagen tog hans farbror Glenn sitt eget liv och lämnade efter sig ett arv av sorg, frågor och osagda berättelser.",
                      "I den här konserten gräver Erik under snö och is och lyfter fram fragment av familjens osagda mytologi. Genom råa personliga berättelser och egna låtar, i Damien Rices, Glen Hansards och Jeff Buckleys tradition, tar han dig med in i förlust, självupptäckt och sökandet efter mening.",
                      "Skriven och regisserad tillsammans med Raphael Rodan, med visuell design och medförfattarskap av Mey Rahimi. Hade premiär på Amsterdam Storytelling Festival i Amsterdam. Delvis finansierad av Svenska Kulturfonden."
                ],
                "quotes": [
                      "Gåshud från början till slut. Din öppenhet är en sådan gåva.",
                      "Det var riktigt imponerande. Både din röst och föreställningen är så vackra. Jag är helt mållös.",
                      "Din föreställning var den bästa avslutningen på den här dagen. Tack för ditt mod och din ärlighet. Dina vackra låtar rörde mitt hjärta."
                ],
                "tourText": "Erik utbildade sig vid Mezrab Storytelling School i Amsterdam (2020–21) och har uppträtt på festivaler i åtta länder. Senast: GLENN på Erzählbühne i Berlin, oktober 2025.",
                "riderValues": [
                      "Soloföreställning, en artist på scen",
                      "60 minuter",
                      "Engelska eller svenska, anges vid bokning",
                      "Minst 3 × 3 m",
                      "Grundläggande scenbelysning med möjlighet till spotlight",
                      "PA-system för sång och akustisk gitarr"
                ],
                "riderNote": "Fullständig teknisk rider och presskit finns på begäran.",
                "bookingHeading": "Ta med GLENN till din scen.",
                "bookingText": "Skriv med uppgifter om lokal, datum och publik, och be om presskit och teknisk rider.",
                "heroAlt": "Två ansikten som träder fram ur mörkret – reklambild för berättarkonserten GLENN",
                "photoAlts": [
                      "Uppträdande på Amsterdam Storytelling Festival",
                      "Uppträdande med gitarr inför en sittande publik på Mezrab i Amsterdam",
                      "Uppträdande på Storying-festivalen i Kroatien"
                ]
          },
          "de": {
                "kind": "Ein Storytelling-Konzert von Erik Sjøholm",
                "tagline": "Wovon wir nicht sprechen",
                "intro": "Ein Künstler allein auf der Bühne, persönliche Geschichten und eigene Lieder. Ein Solokonzert über Erbe, Trauer und das, was Familien unausgesprochen lassen.",
                "facts": "Solokonzert · 60 Minuten · Englisch oder Schwedisch · Ab 16 Jahren",
                "lead": "Ein Storytelling-Konzert, entstanden an dem Tag, an dem Erik Sjøholm zur Welt kam und sein Onkel Glenn sie verliess.",
                "about": [
                      "Stell dir eine Welt vor, die in Schnee gebettet ist, in der Licht und Dunkelheit am Rand der Stille tanzen. Dort wurde Erik geboren, und genau an diesem Tag nahm sich sein Onkel Glenn das Leben und hinterliess ein Erbe aus Trauer, Fragen und unausgesprochenen Geschichten.",
                      "In diesem Konzert gräbt Erik unter Schnee und Eis und fördert Fragmente der unausgesprochenen Mythologie seiner Familie zutage. Mit rohen persönlichen Geschichten und eigenen Liedern, in der Tradition von Damien Rice, Glen Hansard und Jeff Buckley, nimmt er dich mit in Verlust, Selbstentdeckung und die Suche nach Sinn.",
                      "Gemeinsam mit Raphael Rodan geschrieben und inszeniert, mit visuellem Design und Co-Autorschaft von Mey Rahimi. Uraufgeführt beim Amsterdam Storytelling Festival in Amsterdam. Teilweise gefördert von Svenska Kulturfonden."
                ],
                "quotes": [
                      "Gänsehaut von Anfang bis Ende. Deine Offenheit ist ein so grosses Geschenk.",
                      "Es war wirklich beeindruckend. Deine Stimme und die Show sind so schön. Ich bin sprachlos.",
                      "Deine Show war das beste Ende dieses Tages. Danke für deinen Mut und deine Ehrlichkeit. Deine schönen Lieder haben mein Herz berührt."
                ],
                "tourText": "Erik hat an der Mezrab Storytelling School in Amsterdam gelernt (2020–21) und ist auf Festivals in acht Ländern aufgetreten. Zuletzt: GLENN auf der Erzählbühne, Berlin, Oktober 2025.",
                "riderValues": [
                      "Solo-Auftritt, ein Künstler auf der Bühne",
                      "60 Minuten",
                      "Englisch oder Schwedisch, bei der Buchung festgelegt",
                      "Mindestens 3 × 3 m",
                      "Einfache Bühnenbeleuchtung mit Spotlight-Möglichkeit",
                      "PA-Anlage für Gesang und akustische Gitarre"
                ],
                "riderNote": "Vollständiger technischer Rider und Pressemappe auf Anfrage.",
                "bookingHeading": "Bring GLENN auf deine Bühne.",
                "bookingText": "Schreib mit Angabe von Veranstaltungsort, Terminen und Publikum und frag nach Pressemappe und technischem Rider.",
                "heroAlt": "Zwei Gesichter, die aus der Dunkelheit auftauchen – Werbebild für das Storytelling-Konzert GLENN",
                "photoAlts": [
                      "Auftritt beim Amsterdam Storytelling Festival",
                      "Auftritt mit Gitarre vor sitzendem Publikum im Mezrab, Amsterdam",
                      "Auftritt beim Storying-Festival in Kroatien"
                ]
          },
          "fi": {
                "kind": "Tarinankerrontakonsertti, Erik Sjøholm",
                "tagline": "Asiat, joista emme puhu",
                "intro": "Yksi esiintyjä, henkilökohtaisia tarinoita ja omia lauluja. Soolokonsertti perinnöstä, surusta ja siitä, mitä perheissä jää sanomatta.",
                "facts": "Soolokonsertti · 60 minuuttia · englanniksi tai ruotsiksi · Yli 16-vuotiaille",
                "lead": "Tarinankerrontakonsertti, joka syntyi päivänä, jona Erik Sjøholm tuli maailmaan ja hänen setänsä Glenn lähti siitä.",
                "about": [
                      "Kuvittele lumen peittämä maailma, jossa valo ja pimeys tanssivat hiljaisuuden reunalla. Siellä Erik syntyi, ja juuri sinä päivänä hänen setänsä Glenn riisti itseltään hengen jättäen jälkeensä surun, kysymysten ja kertomattomien tarinoiden perinnön.",
                      "Tässä konsertissa Erik kaivaa lumen ja jään alta esiin perheensä kertomattoman mytologian palasia. Raakojen henkilökohtaisten tarinoiden ja omien laulujen kautta, Damien Ricen, Glen Hansardin ja Jeff Buckleyn perinteessä, hän vie sinut menetyksen, itsensä löytämisen ja merkityksen etsimisen äärelle.",
                      "Käsikirjoitettu ja ohjattu yhdessä Raphael Rodanin kanssa; visuaalinen suunnittelu ja kirjoittajakumppanuus Mey Rahimi. Kantaesitys Amsterdam Storytelling Festivalilla Amsterdamissa. Osittain Svenska Kulturfondenin rahoittama."
                ],
                "quotes": [
                      "Kananlihalla alusta loppuun. Avoimuutesi on valtava lahja.",
                      "Se oli todella vaikuttavaa. Sekä äänesi että esitys ovat niin kauniita. Olen aivan mykistynyt.",
                      "Esityksesi oli tämän päivän paras päätös. Kiitos rohkeudestasi ja rehellisyydestäsi. Kauniit laulusi koskettivat sydäntäni."
                ],
                "tourText": "Erik opiskeli Amsterdamin Mezrab Storytelling Schoolissa (2020–21) ja on esiintynyt festivaaleilla kahdeksassa maassa. Viimeksi: GLENN Erzählbühnessä Berliinissä lokakuussa 2025.",
                "riderValues": [
                      "Soolo-esitys, yksi esiintyjä lavalla",
                      "60 minuuttia",
                      "Englanti tai ruotsi, sovitaan varattaessa",
                      "Vähintään 3 × 3 m",
                      "Peruslavavalaistus kohdevalomahdollisuudella",
                      "PA-järjestelmä laululle ja akustiselle kitaralle"
                ],
                "riderNote": "Täydellinen tekninen rider ja pressikansio pyynnöstä.",
                "bookingHeading": "Tuo GLENN lavallesi.",
                "bookingText": "Kirjoita paikka, päivämäärät ja yleisö, ja pyydä pressikansio sekä tekninen rider.",
                "heroAlt": "Kaksi kasvoa, jotka nousevat pimeydestä – GLENN-tarinakonsertin mainoskuva",
                "photoAlts": [
                      "Esiintymässä Amsterdam Storytelling Festivalilla",
                      "Esiintymässä kitaran kanssa istuvalle yleisölle Mezrabissa Amsterdamissa",
                      "Esiintymässä Storying-festivaalilla Kroatiassa"
                ]
          },
          "pt": {
                "kind": "Um concerto narrativo de Erik Sjøholm",
                "tagline": "As coisas de que não falamos",
                "intro": "Um intérprete em palco, histórias pessoais e canções originais. Um concerto a solo sobre herança, luto e o que as famílias deixam por dizer.",
                "facts": "Concerto a solo · 60 minutos · inglês ou sueco · Maiores de 16 anos",
                "lead": "Um concerto narrativo nascido no dia em que Erik Sjøholm veio ao mundo e o seu tio Glenn o deixou.",
                "about": [
                      "Imagina um mundo coberto de neve, onde luz e escuridão dançam à beira do silêncio. Foi ali que Erik nasceu, e nesse mesmo dia o seu tio Glenn tirou a própria vida, deixando um legado de dor, perguntas e histórias não contadas.",
                      "Neste concerto, Erik escava sob a neve e o gelo, trazendo à tona fragmentos da mitologia não dita da sua família. Com histórias pessoais cruas e canções originais, na tradição de Damien Rice, Glen Hansard e Jeff Buckley, leva-te à perda, à descoberta de si e à busca de sentido.",
                      "Escrito e dirigido em coautoria com Raphael Rodan, com design visual e coautoria de Mey Rahimi. Estreou no Amsterdam Storytelling Festival, em Amesterdão. Parcialmente financiado pelo Svenska Kulturfonden."
                ],
                "quotes": [
                      "Arrepios do início ao fim. A tua abertura é uma dádiva enorme.",
                      "Foi realmente impressionante. A tua voz e o espetáculo são tão bonitos. Fiquei sem palavras.",
                      "O teu espetáculo foi o melhor final deste dia. Obrigado pela tua coragem e honestidade. As tuas lindas canções tocaram-me o coração."
                ],
                "tourText": "Erik estudou na Mezrab Storytelling School, em Amesterdão (2020–21), e já atuou em festivais em dez países. Mais recentemente: GLENN no Erzählbühne, em Berlim, em outubro de 2025.",
                "riderValues": [
                      "Apresentação a solo, um intérprete em palco",
                      "60 minutos",
                      "Inglês ou sueco, definido na reserva",
                      "Mínimo 3 × 3 m",
                      "Iluminação básica de palco com possibilidade de foco",
                      "Sistema de som para voz e guitarra"
                ],
                "riderNote": "Rider técnico completo e press kit disponíveis a pedido.",
                "bookingHeading": "Leva GLENN ao teu palco.",
                "bookingText": "Escreve-me com o local, as datas e o público, e pede o press kit e o rider técnico.",
                "heroAlt": "Dois rostos emergindo da escuridão — imagem promocional do concerto narrativo GLENN",
                "photoAlts": [
                      "Atuação no Amsterdam Storytelling Festival",
                      "Atuação com guitarra para um público sentado no Mezrab, em Amesterdão",
                      "Atuação no festival Storying, na Croácia"
                ]
          },
          "it": {
                "kind": "Un concerto narrativo di Erik Sjøholm",
                "tagline": "Le cose di cui non parliamo",
                "intro": "Un solo interprete, storie personali e canzoni originali. Un concerto solista sull'eredità, sul lutto e su ciò che le famiglie lasciano non detto.",
                "facts": "Concerto solista · 60 minuti · inglese o svedese · Dai 16 anni",
                "lead": "Un concerto narrativo nato il giorno in cui Erik Sjøholm è venuto al mondo e suo zio Glenn l'ha lasciato.",
                "about": [
                      "Immagina un mondo ricoperto di neve, dove luce e oscurità danzano al limite del silenzio. È lì che è nato Erik, e proprio quel giorno suo zio Glenn si è tolto la vita, lasciando un'eredità di dolore, domande e storie non dette.",
                      "In questo concerto Erik scava sotto la neve e il ghiaccio, portando alla luce frammenti della mitologia non detta della sua famiglia. Attraverso storie personali crude e canzoni originali, nella tradizione di Damien Rice, Glen Hansard e Jeff Buckley, ti porta dentro la perdita, la scoperta di sé e la ricerca di senso.",
                      "Scritto e diretto insieme a Raphael Rodan, con design visivo e coautoria di Mey Rahimi. Prima assoluta all'Amsterdam Storytelling Festival di Amsterdam. In parte finanziato da Svenska Kulturfonden."
                ],
                "quotes": [
                      "Pelle d'oca dall'inizio alla fine. La tua apertura è un dono enorme.",
                      "È stato davvero impressionante. La tua voce e lo spettacolo sono così belli. Sono senza parole.",
                      "Il tuo spettacolo è stato il modo migliore per finire questa giornata. Grazie per il tuo coraggio e la tua onestà. Le tue belle canzoni mi hanno toccato il cuore."
                ],
                "tourText": "Erik si è formato alla Mezrab Storytelling School di Amsterdam (2020–21) e si è esibito in festival di otto paesi. Da ultimo: GLENN all'Erzählbühne di Berlino, ottobre 2025.",
                "riderValues": [
                      "Spettacolo solista, un solo interprete sul palco",
                      "60 minuti",
                      "Inglese o svedese, specificato alla prenotazione",
                      "Minimo 3 × 3 m",
                      "Illuminazione base del palco con possibilità di spotlight",
                      "Impianto PA per voce e chitarra acustica"
                ],
                "riderNote": "Rider tecnico completo e kit stampa su richiesta.",
                "bookingHeading": "Porta GLENN sul tuo palco.",
                "bookingText": "Scrivi indicando luogo, date e pubblico, e chiedi il kit stampa e il rider tecnico.",
                "heroAlt": "Due volti che emergono dall'oscurità — immagine promozionale del concerto narrativo GLENN",
                "photoAlts": [
                      "In scena all'Amsterdam Storytelling Festival",
                      "In scena con la chitarra davanti a un pubblico seduto al Mezrab, Amsterdam",
                      "In scena allo Storying festival in Croazia"
                ]
          },
          "fr": {
                "kind": "Un concert de narration d'Erik Sjøholm",
                "tagline": "Ce dont on ne parle pas",
                "intro": "Un seul interprète, des histoires personnelles et des chansons originales. Un concert en solo sur l'héritage, le deuil et ce que les familles laissent non dit.",
                "facts": "Concert en solo · 60 minutes · anglais ou suédois · Dès 16 ans",
                "lead": "Un concert de narration né le jour où Erik Sjøholm est venu au monde et où son oncle Glenn l'a quitté.",
                "about": [
                      "Imaginez un monde enveloppé de neige, où lumière et obscurité dansent au bord du silence. C'est là qu'Erik est né, et ce jour-là même, son oncle Glenn a mis fin à ses jours, laissant un héritage de deuil, de questions et d'histoires non dites.",
                      "Dans ce concert, Erik creuse sous la neige et la glace et met au jour des fragments de la mythologie silencieuse de sa famille. À travers des récits personnels bruts et des chansons originales, dans la tradition de Damien Rice, Glen Hansard et Jeff Buckley, il vous emmène au cœur de la perte, de la découverte de soi et de la quête de sens.",
                      "Écrit et mis en scène avec Raphael Rodan, avec une conception visuelle et une coécriture de Mey Rahimi. Créé à l'Amsterdam Storytelling Festival, à Amsterdam. Financé en partie par Svenska Kulturfonden."
                ],
                "quotes": [
                      "La chair de poule du début à la fin. Votre ouverture est un tel cadeau.",
                      "C'était vraiment impressionnant. Votre voix et le spectacle sont si beaux. Je suis sans voix.",
                      "Votre spectacle a été la plus belle fin de cette journée. Merci pour votre courage et votre honnêteté. Vos belles chansons ont touché mon cœur."
                ],
                "tourText": "Erik s'est formé à la Mezrab Storytelling School d'Amsterdam (2020–21) et s'est produit dans des festivals de huit pays. Plus récemment : GLENN à l'Erzählbühne, Berlin, octobre 2025.",
                "riderValues": [
                      "Spectacle en solo, un seul interprète sur scène",
                      "60 minutes",
                      "Anglais ou suédois, précisé à la réservation",
                      "Minimum 3 × 3 m",
                      "Éclairage de scène de base avec possibilité de spot",
                      "Système de sonorisation pour la voix et la guitare acoustique"
                ],
                "riderNote": "Fiche technique complète et dossier de presse sur demande.",
                "bookingHeading": "Amenez GLENN sur votre scène.",
                "bookingText": "Écrivez avec le lieu, les dates et le public, et demandez le dossier de presse et la fiche technique.",
                "heroAlt": "Deux visages émergeant de l'obscurité — image promotionnelle du concert de narration GLENN",
                "photoAlts": [
                      "En concert à l'Amsterdam Storytelling Festival",
                      "En concert avec guitare devant un public assis au Mezrab, Amsterdam",
                      "En concert au festival Storying en Croatie"
                ]
          },
          "es": {
                "kind": "Un concierto narrativo de Erik Sjøholm",
                "tagline": "De lo que no hablamos",
                "intro": "Un solo intérprete, historias personales y canciones originales. Un concierto en solitario sobre la herencia, el duelo y lo que las familias dejan sin decir.",
                "facts": "Concierto en solitario · 60 minutos · inglés o sueco · Mayores de 16 años",
                "lead": "Un concierto narrativo nacido el día en que Erik Sjøholm llegó al mundo y su tío Glenn lo dejó.",
                "about": [
                      "Imagina un mundo cubierto de nieve, donde la luz y la oscuridad danzan al borde del silencio. Allí nació Erik, y ese mismo día su tío Glenn se quitó la vida, dejando un legado de duelo, preguntas e historias no contadas.",
                      "En este concierto, Erik excava bajo la nieve y el hielo y saca a la luz fragmentos de la mitología no contada de su familia. A través de historias personales crudas y canciones originales, en la tradición de Damien Rice, Glen Hansard y Jeff Buckley, te lleva al corazón de la pérdida, el autodescubrimiento y la búsqueda de sentido.",
                      "Escrito y dirigido junto con Raphael Rodan, con diseño visual y coautoría de Mey Rahimi. Se estrenó en el Amsterdam Storytelling Festival, en Ámsterdam. Financiado en parte por Svenska Kulturfonden."
                ],
                "quotes": [
                      "Piel de gallina de principio a fin. Tu franqueza es un regalo enorme.",
                      "Fue realmente impresionante. Tu voz y el espectáculo son tan hermosos. Me he quedado sin palabras.",
                      "Tu espectáculo fue el mejor final de este día. Gracias por tu valentía y tu honestidad. Tus preciosas canciones tocaron mi corazón."
                ],
                "tourText": "Erik se formó en la Mezrab Storytelling School de Ámsterdam (2020–21) y ha actuado en festivales de ocho países. Lo más reciente: GLENN en el Erzählbühne, Berlín, octubre de 2025.",
                "riderValues": [
                      "Espectáculo en solitario, un solo intérprete en escena",
                      "60 minutos",
                      "Inglés o sueco, especificado al reservar",
                      "Mínimo 3 × 3 m",
                      "Iluminación básica de escenario con posibilidad de foco",
                      "Sistema de PA para voz y guitarra acústica"
                ],
                "riderNote": "Rider técnico completo y dosier de prensa bajo petición.",
                "bookingHeading": "Lleva GLENN a tu escenario.",
                "bookingText": "Escribe con el lugar, las fechas y el público, y pide el dosier de prensa y el rider técnico.",
                "heroAlt": "Dos rostros que emergen de la oscuridad — imagen promocional del concierto narrativo GLENN",
                "photoAlts": [
                      "Actuando en el Amsterdam Storytelling Festival",
                      "Actuando con guitarra ante un público sentado en el Mezrab, Ámsterdam",
                      "Actuando en el festival Storying en Croacia"
                ]
          }
    },
  },
  {
    slug: "donkey",
    title: "The Donkey's Jaw",
    byline: SHOW_BYLINES.donkey,
    kind: "Storytelling with live music",
    tagline: "What kind of stories did you grow up with?",
    intro: "Raphael Rodan takes the Old Testament tales of Cain and Abel, Samson and Delilah and King Saul, strips them of religion and holds them up against his own life. Erik plays and sings alongside.",
    facts: "Duo · 60 minutes · English",
    captionKey: "donkeyText",   // the real caption line, from dictionaries book.donkeyText (translated)
    heroImage: "/images/stories/donkey/cover.jpg",
    heroAlt: "The Donkey's Jaw",
    cover: { src: "/images/stories/donkey/cover.jpg", alt: "Raphael Rodan in a white shirt with an eaten apple on the chest, Erik Sjøholm behind his shoulder, in front of a dark door", width: 2000, height: 1414 },
    lead: "\"For me, these were the stories where God is the bad guy and women have no place but as a rib covering a man's lungs: the notorious stories of the Old Testament.\"",
    about: [
      "Raphael Rodan tells about growing up in modern Israel, falling in love with his first girlfriend, being jealous of his brother and being rejected by his father. Moving between salty humour and moments of great depth, he uses the old tales to think aloud with the audience about things that matter as much today as they did thousands of years ago.",
      "\"I couldn't help but see how these stories repeat themselves, old stories camouflaged in new costumes… just like the forbidden fruit of knowledge from the garden of Eden that is sitting in the middle of your iPhone.\"",
      "Erik Sjøholm accompanies the telling with guitar and song, with a hint of Leonard Cohen in the air.",
    ],
    credits: [
      { role: "Performed by", name: "Raphael Rodan and Erik Sjøholm" },
      { role: "Directed by", name: "Titus Tiel Groenestege" },
      { role: "Written by", name: "Raphael Rodan" },
      { role: "Additional writer", name: "Sahand Sahebdivani" },
      { role: "Music by", name: "Erik Sjøholm" },
    ],
    trailerYoutubeId: "meNqJzh1ubg",
    trailerTitle: "The Donkey's Jaw — part 1",   // the YouTube title is "The Donkey's Jaw - Raphael Rodan & Erik Sjøholm | Part 1"
    secondVideo: { youtubeId: "BinzcI3u7yc", title: "The Donkey's Jaw — the whole show, at Mezrab, Amsterdam" },
    quotes: [],
    tourText: "Performed since 2021 in the Netherlands, Croatia, Ireland, Hungary and Germany.",
    venues: ["Bostheater, Amsterdam (2021)", "Mezrab, Amsterdam (2021)", "Amsterdam Storytelling Festival (2021)", "STORYing Festival, Zagreb (2022)", "Tussenland, Zwolle (2022)", "Dún Laoghaire Storytelling Festival (2023)", "Pannon Storyfest, Hungary (2023)", "OASE Storytelling Festival, Berlin (2024)"],
    photos: [
      { src: "/images/stories/donkey/stage-0.jpg", alt: "Erik Sjøholm with guitar and Raphael Rodan, gesturing as he tells, side by side on a dark stage", width: 2000, height: 1333 },
      { src: "/images/stories/donkey/stage-1.jpg", alt: "Erik Sjøholm playing guitar in the background while Raphael Rodan looks out at the audience", width: 2000, height: 1333 },
      { src: "/images/stories/donkey/stage-2.jpg", alt: "Raphael Rodan leaning forward on a stool with open arms, Erik Sjøholm playing guitar behind him in blue light", width: 2000, height: 1333 },
      { src: "/images/stories/donkey/stage-3.jpg", alt: "Raphael Rodan smiling on stage next to Erik Sjøholm with his guitar", width: 2000, height: 1333 },
      { src: "/images/stories/donkey/show-image.jpg", alt: "Black-and-white photo of Erik Sjøholm singing with guitar beside Raphael Rodan", width: 2000, height: 1250 },
    ],
    rider: [
      { label: "format", value: "Two performers: a storyteller and a musician" },
      { label: "duration", value: "60 minutes" },
      { label: "language", value: "English" },
      // DRAFT for Erik: stage, lighting and sound rows are condensed from the technical rider PDF
      { label: "stage", value: "Three black platforms in an L-shape and a red wooden chair, in front of a dark curtain" },
      { label: "lighting", value: "A warm wash over mainly the front of the stage, for an intimate feel" },
      { label: "sound", value: "Head mic for the storyteller; nylon-string guitar and vocals (Telefunken M80) through a TC Helicon pedal with two XLR lines to the desk; one monitor" },
    ],
    // DRAFT for Erik: check who supplies what; the rider lists what is needed (1 head mic, 1 mic stand, 1 jack cable, 4 XLR cables, power leads, monitor)
    riderNote: "For the venue: a head mic, a mic stand, a jack cable, four XLR cables, power leads and a monitor. The full technical rider and press kit are sent on request.",
    riderFigure: { src: "/images/stories/donkey/stage-plan.jpg", alt: "Stage plan: a dark theatre curtain with three black platforms in an L-shape and a red wooden chair", caption: "Stage plan", width: 1400, height: 830 },
    bookingHeading: "Bring The Donkey's Jaw to your stage.",
    bookingText: "Write with your venue, dates and audience, and ask for the press kit and technical rider.",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: The Donkey's Jaw",
  },
  {
    slug: "freedombird",
    title: "Freedombird",
    byline: SHOW_BYLINES.freedombird,
    kind: "A bilingual storytelling concert for children and families",
    tagline: "You can silence a singer. You cannot silence the song.",
    intro: "The Bird That Would Not Stop Singing: stories in German and English, live songs, and a refrain without words that the whole room ends up singing. With Kathleen Rappolt.",
    facts: "Duo · About 60 minutes · German and English · Ages 8+",
    captionKey: "freedombirdText",   // the real caption line, from dictionaries book.freedombirdText (translated)
    heroImage: "/images/shows/show-freedombird.jpg",
    heroAlt: "Freedombird",
    cover: { src: "/images/shows/show-freedombird.jpg", alt: "A golden feather dissolving into small birds: artwork for Freedombird", width: 800, height: 1192 },
    lead: "A hunter hears a golden bird singing high in a tree, and its song is a taunt: na-na-na-na-na-na.",
    about: [
      "He shoots it, and the song goes on. He cooks it, and the song rises out of the pot. He buries it, and the song comes up through the earth. At last he shuts what is left in a box and throws it in the river. Far downstream, children find the box and open it, and golden birds fly up, all singing the same song.",
      "Around this tale Kathleen Rappolt tells of her feather collection, where every feather has its own tale, and of the merchant and the parrot. Erik tells a true one from his childhood summers on a skerry in Finland: a gull with a ring on its leg that turned out to spend every winter in Brussels, a father who ringed birds, and a boy who dreamed of flying and later did, as a paraglider pilot.",   // DRAFT for Erik
      "The two languages are not translated line by line. Kathleen tells in German, Erik sings and tells in English, and the na-na-na refrain belongs to no language at all. By the end the audience are the birds.",
      "After \"The Freedom Bird\" as told by David Holt, who heard it from a boy in Chiang Mai, Thailand, in 1971.",
    ],
    songs: [
      { title: "Auf einem Baum ein Kuckuck saß", note: "Traditional German song about a hunter and a singing bird. Opens and closes the show." },   // DRAFT for Erik: title (Kuckuck / Vogel)
      { title: "Play Dead", note: "After the parrot's tale. Everyone plays dead, then flies up on one, two, three." },
      { title: "Higher And Higher", note: "After Erik's own tale. Everyone sings the refrain: round and around, higher and higher." },
      { title: "Freedom Bird", note: "When the birds fly out of the box: \"I am the freedom bird, no one can silence me.\"" },
    ],
    credits: [
      { role: "Storytelling (German)", name: "Kathleen Rappolt" },
      { role: "Songs, music and storytelling (English)", name: "Erik Sjøholm" },
    ],
    audience: "Children and families, ages 8 and up. Younger siblings and adults can follow along.",
    quotes: [],
    tourText: "First performed as the closing show of the International Children's Book Festival at DAI Heidelberg, 11 October 2026.",
    venues: [],
    photos: [],
    rider: [
      { label: "format", value: "Two performers: a storyteller and a singer with guitar" },
      { label: "duration", value: "About 60 minutes" },
      { label: "language", value: "German and English" },
      { label: "stage", value: "A room with good acoustics and a clear view of the stage, that can go properly quiet" },
      { label: "sound", value: "All music is live and acoustic; the audience's voices are part of it" },
    ],
    bookingHeading: "Bring Freedombird to your stage.",
    bookingText: "Write with your venue, dates and audience.",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: Freedombird",
  },
  {
    slug: "fox",
    title: "Fox Fire",
    byline: SHOW_BYLINES.fox,
    kind: "Storytelling with live music",
    tagline: "Songs and stories from the North",
    intro: "The Finnish tales of Väinämöinen, who was born old and sang the world into being. Told and sung with a guitar, and with memories of a childhood home on the Ostrobothnian coast, where the stories passed from father to son.",
    facts: "Erik's part: 50 minutes · English",
    captionKey: "foxText",   // the real caption line, from dictionaries book.foxText (translated)
    heroImage: "/images/stories/fox/cover.jpg",
    heroAlt: "Fox Fire",
    cover: { src: "/images/stories/fox/cover.jpg", alt: "Old black-and-white family photo: a man in a striped jumper sitting on the floor with a guitar, a small child standing at the strings", width: 1500, height: 2000 },
    lead: "My father said: to write a song, you need to know the origin of what you are singing about.",   // DRAFT for Erik: shortened from the script line
    about: [
      "Then he started telling about Väinämöinen, the eternal singer. The tales follow one another: the seeds of life, the singing contest with Joukahainen, Aino, the giant Antero Vipunen, the bear stone and the first kantele.",
      "Erik also looks at the myths with today's eyes. When Aino is promised away as the prize in a singing contest, he stops and tells her side: she chooses the lake over the marriage.",
      "The evening ends with what his father handed on: a guitar, a few chords, and a language written in blood and bone.",
      "Fox Fire was created in 2024 with the storyteller Nick Hennessey, on commission from the Alden Biesen storytelling festival in Belgium, as an evening in two parts of 50 minutes.",
    ],
    songs: [
      { title: "The Seeds Of Life", note: "Väinämöinen sings plants and forest onto a barren land." },
      { title: "Freedom", note: "Aino's song from the bottom of the lake." },
      { title: "The Origin Of Love", note: "The giant Antero Vipunen's answer to Väinämöinen's question." },
      { title: "Great Big Bear", note: "A song to the bear and the Great Bear, about the ancestors." },
      { title: "Song Of Belonging", note: "The first note of the kantele, and a song about roots." },
      { title: "Strandlek", note: "A recurring theme about the roles our own time hands us." },   // DRAFT for Erik: credit (not Erik's own song?)
    ],
    credits: [
      { role: "Created by", name: "Erik Sjøholm and Nick Hennessey" },
      { role: "Commissioned by", name: "Alden Biesen storytelling festival, Belgium (2024)" },
    ],
    quotes: [],
    tourText: "Performed at the Alden Biesen storytelling festival in Belgium, 2024.",
    venues: [],
    photos: [],
    rider: [
      { label: "format", value: "One teller, one guitar" },
      { label: "duration", value: "50 minutes (Erik's part)" },
      { label: "language", value: "English" },
      { label: "stage", value: "A clear performance area with the audience close, and a room that can go quiet" },
      { label: "sound", value: "Amplification for voice and guitar" },
    ],
    bookingHeading: "Bring Fox Fire to your stage.",
    bookingText: "Write with your venue, dates and audience.",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: Fox Fire",
  },
  {
    slug: "myths",
    title: "Myths Unplugged",
    byline: SHOW_BYLINES.myths,
    kind: "A storytelling concert by Erik Sjøholm",
    tagline: "Nordic mythology, told and sung",
    intro: "One person, one guitar and seven songs. The Norse myths of fate, the world tree and Odin's runes, woven together with Erik's own story.",
    facts: "Solo · About 50 minutes · Swedish or English",
    captionKey: "mythsText",   // the real caption line, from dictionaries book.mythsText (translated)
    heroImage: "/images/stories/myths/cover.jpg",
    heroAlt: "Myths Unplugged",
    cover: { src: "/images/stories/myths/cover.jpg", alt: "Black-and-white photo of Erik Sj\u00f8holm in a coat looking back over his shoulder by a large tree, a fire glowing in the foreground", width: 1500, height: 2000 },
    lead: "The three Norns, the sisters of fate, are the most powerful storytellers there have ever been: they decide when one person is born and another dies.",
    about: [
      "Urd, Verdandi and Skuld write every person's fate. Erik tells how the world is made from fire and ice, how Odin, Vili and Ve raise the world tree Yggdrasil and breathe life into two pieces of driftwood, and how Odin hangs nine nights in the tree to learn the runes.",
      "His own life is woven in: the first time he tried to write a song, three days in front of a blank page, and the question of how to live when you know that time runs out.",
      "The audience is part of it. Erik asks for names and where people live, and everyone gets to imagine their own name written in the Book of Fate. The songs arrive in the middle of the telling, where words stop being enough.",
    ],
    songs: [
      { title: "Elden", note: "The opening song: a silent old man at the campfire, and a book that never ends." },
      { title: "Hela världen kretsar kring oss", note: "A child who is sure the axis of the world stands in their own village." },
      { title: "Under snötäcket", note: "Erik's first song, written at the window on a snowy evening." },
      { title: "Bakom våra murar", note: "About the walls we build around us, and the longing to see and be seen." },
      { title: "Sanden i min hand", note: "About time running out, and how to live a life." },
      { title: "För att leva, måste vi dö", note: "The closing song: every life has a beginning, a middle and an end." },
      { title: "Rådarens hamn", note: "About the rå, a being from folk belief that watches over a place." },   // DRAFT for Erik: not in the script; keep?
    ],
    credits: [{ role: "Stories, songs and performance", name: "Erik Sjøholm" }],
    quotes: [],
    tourText: "First performed at the Alden Biesen storytelling festival in Belgium, 2024.",
    venues: [],
    photos: [],
    rider: [
      { label: "format", value: "Solo: storytelling and song, one person on stage" },
      { label: "duration", value: "About 50 minutes" },
      { label: "language", value: "Swedish or English" },
      { label: "stage", value: "A free floor or stage area, with the audience sitting close" },
      { label: "sound", value: "Good sound for voice and guitar" },
    ],
    bookingHeading: "Bring Myths Unplugged to your stage.",
    bookingText: "Write with your venue, dates and audience.",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: Myths Unplugged",
  },
  {
    slug: "whistler",
    title: "The Whistler of Dreams",
    byline: SHOW_BYLINES.whistler,
    kind: "Storytelling with live music",
    tagline: "The story of Joseph, without the religion",   // DRAFT for Erik
    intro: "Raphael Rodan tells the Old Testament tale of Joseph against his own experience of being rejected by his father. The music is written and performed live by Erik.",
    facts: "Duo · 60 minutes · English",
    captionKey: "whistlerText",   // the real caption line, from dictionaries book.whistlerText (translated)
    heroImage: "/images/stories/whistler/cover.jpg",
    heroAlt: "The Whistler of Dreams",
    cover: { src: "/images/stories/whistler/cover.jpg", alt: "Erik Sjøholm in a striped poncho and Raphael Rodan standing in tall dune grass", width: 2000, height: 1331 },
    lead: "\"I couldn't help but see how these stories repeat themselves, old stories camouflaged in new costumes.\"",
    about: [
      "\"…just like the forbidden fruit of knowledge from the garden of Eden that is sitting in the middle of your iPhone.\" As outrageous as these tales may sound to modern ears, is there hidden wisdom to be found in them?",
      "Moving between salty humour and moments of great depth, Raphael Rodan uses the old tale to think aloud with the audience about things that are as relevant today as they were thousands of years ago. Erik Sjøholm sings and plays alongside.",
    ],
    credits: [
      { role: "Storytelling and script", name: "Raphael Rodan" },
      { role: "Music written and performed by", name: "Erik Sjøholm" },
      { role: "Directed by", name: "Titus Tiel Groenestege" },
    ],
    quotes: [],
    tourText: "",
    venues: ["Mezrab, Amsterdam (2022)", "STORYing Festival, Zagreb (2023)", "Dún Laoghaire Storytelling Festival (2023)"],
    photos: [
      { src: "/images/stories/whistler/dunes-close.jpg", alt: "Raphael Rodan in a leather jacket and Erik Sjøholm in a striped poncho, close up in the dune grass", width: 2000, height: 1331 },
      { src: "/images/stories/whistler/dunes-portrait.jpg", alt: "Erik Sjøholm standing in the dune grass, Raphael Rodan sitting on the sand in front of him", width: 1331, height: 2000 },
      { src: "/images/stories/whistler/dunes-wide.jpg", alt: "The two performers walking away through a wide field of dune grass under a pale sky", width: 2000, height: 1331 },
    ],
    rider: [
      { label: "format", value: "Two performers: a storyteller and a musician" },
      { label: "duration", value: "60 minutes" },
      { label: "language", value: "English" },
    ],
    bookingHeading: "Bring The Whistler of Dreams to your stage.",
    bookingText: "Write with your venue, dates and audience.",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: The Whistler of Dreams",
  },
  {
    slug: "onlyyou",
    title: "Only You",
    byline: SHOW_BYLINES.onlyyou,
    kind: "A storytelling show with live music",
    intro: "A musical storytelling show, based on a true story, by storyteller Pleun van Vliet and musician Erik Sjøholm.",
    facts: "Duo · 45 minutes · Dutch or English",
    captionKey: "onlyYouText",   // the real caption line, from dictionaries book.onlyYouText (translated)
    heroImage: "/images/stories/onlyyou/cover.jpg",
    heroAlt: "Only You",
    cover: { src: "/images/stories/onlyyou/cover.jpg", alt: "Erik Sjøholm playing guitar on a path through tall grass, with Pleun van Vliet walking behind him", width: 1500, height: 2000 },
    lead: "\"You just need one thing in life, something outside yourself, something that is not yet there. An idea that you want to explore and then: complete.\"",
    about: [
      "Two characters are desperately in search of a memory to die for: a tepid, middle-aged American actor whose only claim to fame is his talent for playing risk free supporting roles. And a bright, young Dutch writer, who one winter night decides to simply extinguish her brazen flame in a freezing canal just outside the window of his five-star hotel.",
      "What will happen when these two meet? Only the concierge of the hotel knows their encounter is no accident… He will provide them with a leading role for the rest of their lives, and a memory they'll never forget.",
      "Only You can be played in a private room or a bigger lounge, during lunch, tea or dinner, inside or outside: preferably in a closed area like a garden, veranda, courtyard or square.",
    ],
    credits: [
      { role: "Concept & text", name: "Pleun van Vliet" },
      { role: "Music & lyrics", name: "Erik Sjøholm" },
      { role: "Stage direction", name: "Stefan van Wieringen" },
    ],
    audience: "Not suited for small children.",
    trailerYoutubeId: "9-EE5wbza-A",
    trailerTitle: "Only You — trailer",
    quotes: [],
    tourText: "First performed on 25 September 2021 in four outdoor shows of 30–40 minutes at the J.W. Siebbeleshof in Amsterdam, on the mosaic of Hans Andreus's poem \"Liedje\". Played again at the NDSM in Amsterdam in June 2022.",
    venues: ["J.W. Siebbeleshof, Amsterdam (2021)", "NDSM, Amsterdam (2022)"],
    photos: [
      { src: "/images/stories/onlyyou/square.jpg", alt: "Erik Sjøholm in a hat playing guitar on a round mosaic in a courtyard, with Pleun van Vliet seated at a table set for tea", width: 2000, height: 1333 },
    ],
    rider: [
      { label: "format", value: "Two performers: a storyteller and a musician" },
      { label: "duration", value: "45 minutes" },
      { label: "language", value: "Dutch or English" },
      { label: "stage", value: "A playing area of at least 2 × 3 m, inside or outside: a private room, lounge, garden, veranda, courtyard or square" },
      { label: "sound", value: "No amplification needed; guests within hearing distance (max. 3–5 m)" },
    ],
    // DRAFT for Erik: wording condensed from the show description PDF (no price, no contact data)
    riderNote: "Good to know: it can play during lunch, tea or dinner. We need about 45 minutes before the show to check the space and sound, and 15 minutes after to clean up.",
    bookingHeading: "Bring Only You to your stage.",
    bookingText: "Write with your venue, dates and audience.",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: Only You",
  },
  {
    slug: "luck",
    title: "By The Touch Of A Lucky Coin",
    byline: SHOW_BYLINES.luck,
    kind: "Storytelling, live music and movement",
    tagline: "A storytelling show with live music about wishes and longing",
    intro: "A magpie finds a golden coin, and the coin passes through the hands of characters who each carry an unspoken wish. With Kathleen Rappolt.",
    facts: "Duo · 60 minutes · English, German or both",
    captionKey: "luckText",   // the real caption line, from dictionaries book.luckText (translated)
    heroImage: "/images/stories/luck/cover.jpg",
    heroAlt: "By The Touch Of A Lucky Coin",
    cover: { src: "/images/stories/luck/cover.jpg", alt: "Kathleen Rappolt in a blue dress telling on a festival stage under pink light, with Erik Sjøholm on guitar beside her", width: 2000, height: 1335 },
    lead: "\"I guess we need a touch of luck to make our dreams come true.\"",
    about: [
      "A woman wishes for a child. A magpie wants to fly beyond the clouds. A young captain wishes for a safe journey, and the sea king's youngest daughter dreams of love. A golden coin passes between them, and each time it changes what happens next.",
      "The show draws on Andersen's The Little Mermaid and on the Finnish Kalevala, and mixes them with personal stories, live music and movement. It grew out of a short tale made for the Story OASE Festival in Berlin in 2024.",
    ],
    credits: [{ role: "By", name: "Kathleen Rappolt and Erik Sjøholm" }],
    trailerYoutubeId: "yBnerDHX-uY",
    trailerTitle: "By The Touch Of A Lucky Coin — trailer",
    quotes: [],
    venues: [],
    photos: [
      { src: "/images/stories/luck/stage-wide.jpg", alt: "Wide view of the festival tent stage at night: Kathleen Rappolt with arms spread, Erik Sjøholm playing guitar, the audience in the foreground", width: 2000, height: 1335 },
    ],
    rider: [
      { label: "format", value: "Two performers: storytelling, live music and movement" },
      { label: "duration", value: "60 minutes" },
      { label: "language", value: "English, German or bilingual" },
    ],
    bookingHeading: "Bring By The Touch Of A Lucky Coin to your stage.",
    bookingText: "Write with your venue, dates and audience.",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: By The Touch Of A Lucky Coin",
  },
  // Archive page: not in ShowWindow, not in the booking sheet, no booking block, noindex.
  // DRAFT for Erik: archive page for Silaba; all text from the 2021 draft and festival programme, please read it through
  {
    slug: "silaba",
    title: "Silaba",
    byline: SHOW_BYLINES.silaba,
    kind: "A storytelling show with live music",
    tagline: "A storytelling show about trust and uncertainties",
    intro: "A mother in Uganda sends her daughter away. A father from Turkey is about to lose custody of his son.",
    facts: "Three performers · 55 minutes",
    heroImage: "/images/stories/silaba/cover.jpg",
    heroAlt: "Silaba",
    cover: { src: "/images/stories/silaba/cover.jpg", alt: "The three performers of Silaba, Erik Sjøholm with a guitar in the middle, in front of a blue wooden boat standing on end in the grass", width: 2000, height: 1333 },
    about: [
      "Silaba in the Luganda language means invisible, but it can also mean “I can’t see”. We’re sitting in a boat together with Naomi Namutebi (UG), Betal Özay (TR) and Erik Sjøholm (FIN), heading towards an island called Atlantis. Is this a dream?",
      "In this storytelling journey the line of truth is blurred between raw personal stories and twisted mythological stories. In between the stories a guitar chord rings, voices join to sing, and when we arrive at the dock a transformation has taken place.",
    ],   // DRAFT for Erik: Erik's own Silaba text, lightly tightened

    credits: [
      { role: "With", name: "Naomi Namutebi, Betal Özay and Erik Sjøholm" },
      { role: "Directed by", name: "Raphael Rodan" },
    ],
    quotes: [],
    venues: ["Oerol Festival, Terschelling (2021)", "Amsterdam Storytelling Festival, opening night (2021)"],
    photos: [
      { src: "/images/stories/silaba/boat-portrait.jpg", alt: "The blue boat standing on its end in the grass, Erik Sjøholm sitting in it with a guitar, the two other performers at its foot", width: 1333, height: 2000 },
    ],
    rider: [],
    bookingText: "",
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Silaba",
    photoCredit: "Nichon Glerum",
    archive: true,
    placeholder: true,
    placeholderFields: ["lead", "rider", "tourText"],
  },
];

/** Shows that have a page: the Stories list links these cards to /stories/[slug] (ids match ShowWindow's show ids). */
export const SHOW_PAGE_SLUGS: string[] = SHOW_PAGES.map((s) => s.slug);

export function getShowPage(slug: string): ShowPage | undefined {
  return SHOW_PAGES.find((s) => s.slug === slug);
}

/** The show with its copy in the visitor's language; any field without a translation keeps the English text. */
export function localizeShow(show: ShowPage, locale: string): ShowPage {
  const own = show.i18n?.[locale as ShowLocale];
  const extra = SHOW_I18N[show.slug]?.[locale as ShowLocale];
  if (!own && !extra) return show;
  const c: ShowCopy = { ...own, ...extra };
  // photo alts merge per index: an empty string in the extra copy keeps the entry from show.i18n
  const alts = show.photos.map((_, i) => extra?.photoAlts?.[i] || own?.photoAlts?.[i] || "");
  const hasAlts = alts.some(Boolean);
  const same = (a: unknown[] | undefined, b: unknown[] | undefined) => !!a && !!b && a.length === b.length;
  return {
    ...show,
    kind: c.kind ?? show.kind,
    tagline: c.tagline ?? show.tagline,
    intro: c.intro ?? show.intro,
    facts: c.facts ?? show.facts,
    lead: c.lead ?? show.lead,
    about: same(c.about, show.about) ? c.about! : show.about,
    quotes: same(c.quotes, show.quotes) ? show.quotes.map((q, i) => ({ ...q, text: c.quotes![i] })) : show.quotes,
    tourText: c.tourText ?? show.tourText,
    rider: same(c.riderValues, show.rider) ? show.rider.map((r, i) => ({ ...r, value: c.riderValues![i] })) : show.rider,
    riderNote: c.riderNote ?? show.riderNote,
    riderFigure: show.riderFigure && c.figureCaption ? { ...show.riderFigure, caption: c.figureCaption } : show.riderFigure,
    bookingHeading: c.bookingHeading ?? show.bookingHeading,
    bookingText: c.bookingText ?? show.bookingText,
    heroAlt: c.heroAlt ?? show.heroAlt,
    photos: hasAlts ? show.photos.map((p, i) => ({ ...p, alt: alts[i] || p.alt })) : show.photos,
    songs: show.songs && same(c.songNotes, show.songs) ? show.songs.map((x, i) => ({ ...x, note: c.songNotes![i] })) : show.songs,
    credits: show.credits && same(c.creditRoles, show.credits) ? show.credits.map((x, i) => ({ ...x, role: c.creditRoles![i] })) : show.credits,
    audience: c.audience ?? show.audience,
    trailerTitle: c.trailerTitle ?? show.trailerTitle,
    secondVideo: show.secondVideo && c.secondVideoTitle ? { ...show.secondVideo, title: c.secondVideoTitle } : show.secondVideo,
  };
}
