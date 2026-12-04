// Show pages (/stories/[slug]). To add a show: add one entry to SHOW_PAGES (content from the show's own material only),
// and add its id to SHOW_PAGE_SLUGS (ids match components/ShowWindow.tsx) so the Stories list links to it.
// Show-specific copy is English, with optional per-locale translations in `i18n` (English is the fallback for any missing field).
// Entries with `placeholder: true` are placeholder pages: noindex, out of the sitemap, and every field listed in
// `placeholderFields` is still to be written. Remove `placeholder` (and fill those fields) when the real text is in.
// Source for GLENN: storyteller.eriksjoholm.com (content only; the page itself is built natively here).

export type ShowPhoto = { src: string; alt: string };
export type ShowRiderRow = { label: "format" | "duration" | "language" | "stage" | "lighting" | "sound"; value: string };
export type ShowLocale = "sv" | "de" | "fi" | "pt" | "it" | "fr" | "es";

/** Translatable show copy. Arrays are positional (quotes/riderValues/photoAlts follow the English entries). Names, venues and the mailto subject stay as they are. */
export type ShowCopy = {
  kind?: string; tagline?: string; intro?: string; facts?: string; lead?: string;
  about?: string[]; quotes?: string[]; tourText?: string; riderValues?: string[]; riderNote?: string;
  bookingHeading?: string; bookingText?: string; heroAlt?: string; photoAlts?: string[];
};

export type ShowPage = {
  slug: string;
  title: string;
  kind?: string;                // eyebrow above the title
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
  bookingHeading?: string;
  bookingText: string;
  bookingEmail: string;
  bookingSubject: string;       // used as the mailto subject (stays in English)
  placeholder?: boolean;
  placeholderFields?: string[]; // what still needs real content (placeholder pages only)
  i18n?: Partial<Record<ShowLocale, ShowCopy>>;
};

const PLACEHOLDER_DESCRIPTION = "Show description coming soon. This text is a placeholder.";
const PLACEHOLDER_BOOKING = "Booking details coming soon. This text is a placeholder.";
const PLACEHOLDER_FIELDS = ["kind", "tagline", "intro", "facts", "lead", "about", "trailerYoutubeId", "quotes", "tourText", "venues", "photos", "rider", "riderNote", "bookingHeading", "bookingText"];

export const SHOW_PAGES: ShowPage[] = [
  {
    slug: "glenn",
    title: "GLENN",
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
    tourText: "Erik trained at Amsterdam\u2019s Mezrab Storytelling School (2020\u201321) and has performed at festivals in eight countries. Most recently: GLENN at Erz\u00e4hlb\u00fchne, Berlin, October 2025.",
    venues: [
      "Amsterdam Storytelling Festival", "Storying Festival, Zagreb", "Tumanyan International Storytelling Festival, Armenia",
      "Tussenland Storytelling Festival, Zwolle", "Story Oase, Berlin", "Oerol Festival", "Berättarfestivalen, Skellefteå",
      "D\u00fan Laoghaire Storytelling Festival", "Pannon Storyfest, Hungary", "Alden Biesen, Belgium", "Arbogast folk festival",
    ],
    photos: [
      { src: "/images/shows/glenn/amsterdam-silaba.jpg", alt: "Performing at the Amsterdam Storytelling Festival" },
      { src: "/images/shows/glenn/mezrab.jpg", alt: "Performing with guitar to a seated audience at Mezrab, Amsterdam" },
      { src: "/images/shows/glenn/croatia-storying.jpg", alt: "Performing at the Storying festival in Croatia" },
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
                "lead": "Ein Storytelling-Konzert, entstanden an dem Tag, an dem Erik Sjøholm zur Welt kam und sein Onkel Glenn sie verließ.",
                "about": [
                      "Stell dir eine Welt vor, die in Schnee gebettet ist, in der Licht und Dunkelheit am Rand der Stille tanzen. Dort wurde Erik geboren, und genau an diesem Tag nahm sich sein Onkel Glenn das Leben und hinterließ ein Erbe aus Trauer, Fragen und unausgesprochenen Geschichten.",
                      "In diesem Konzert gräbt Erik unter Schnee und Eis und fördert Fragmente der unausgesprochenen Mythologie seiner Familie zutage. Mit rohen persönlichen Geschichten und eigenen Liedern, in der Tradition von Damien Rice, Glen Hansard und Jeff Buckley, nimmt er dich mit in Verlust, Selbstentdeckung und die Suche nach Sinn.",
                      "Gemeinsam mit Raphael Rodan geschrieben und inszeniert, mit visuellem Design und Co-Autorschaft von Mey Rahimi. Uraufgeführt beim Amsterdam Storytelling Festival in Amsterdam. Teilweise gefördert von Svenska Kulturfonden."
                ],
                "quotes": [
                      "Gänsehaut von Anfang bis Ende. Deine Offenheit ist ein so großes Geschenk.",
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
                "lead": "Um concerto narrativo nascido no dia em que Erik Sjøholm veio ao mundo e seu tio Glenn o deixou.",
                "about": [
                      "Imagine um mundo coberto de neve, onde luz e escuridão dançam à beira do silêncio. Foi ali que Erik nasceu, e naquele mesmo dia seu tio Glenn tirou a própria vida, deixando um legado de dor, perguntas e histórias não contadas.",
                      "Neste concerto, Erik escava sob a neve e o gelo, trazendo à tona fragmentos da mitologia não dita de sua família. Com histórias pessoais cruas e canções originais, na tradição de Damien Rice, Glen Hansard e Jeff Buckley, ele leva você à perda, à descoberta de si e à busca de sentido.",
                      "Escrito e dirigido em coautoria com Raphael Rodan, com design visual e coautoria de Mey Rahimi. Estreou no Amsterdam Storytelling Festival, em Amsterdã. Parcialmente financiado pelo Svenska Kulturfonden."
                ],
                "quotes": [
                      "Arrepios do início ao fim. Sua abertura é um presente enorme.",
                      "Foi realmente impressionante. Sua voz e o espetáculo são tão bonitos. Estou sem palavras.",
                      "Seu espetáculo foi o melhor fim deste dia. Obrigado pela sua coragem e honestidade. Suas lindas canções tocaram meu coração."
                ],
                "tourText": "Erik estudou na Mezrab Storytelling School, em Amsterdã (2020–21), e já se apresentou em festivais em oito países. Mais recentemente: GLENN no Erzählbühne, em Berlim, em outubro de 2025.",
                "riderValues": [
                      "Apresentação a solo, um intérprete em palco",
                      "60 minutos",
                      "Inglês ou sueco, definido na reserva",
                      "Mínimo 3 × 3 m",
                      "Iluminação básica de palco com possibilidade de spotlight",
                      "Sistema PA para voz e violão"
                ],
                "riderNote": "Rider técnico completo e press kit disponíveis mediante solicitação.",
                "bookingHeading": "Leve GLENN ao seu palco.",
                "bookingText": "Escreva com o local, as datas e o público, e peça o press kit e o rider técnico.",
                "heroAlt": "Dois rostos emergindo da escuridão — imagem promocional do concerto narrativo GLENN",
                "photoAlts": [
                      "Apresentação no Amsterdam Storytelling Festival",
                      "Apresentação com violão para um público sentado no Mezrab, em Amsterdã",
                      "Apresentação no festival Storying, na Croácia"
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
    captionKey: "donkeyText",   // the real caption line, from dictionaries book.donkeyText (translated)
    heroImage: "/images/shows/show-donkey-duo.jpg",
    heroAlt: "The Donkey's Jaw",
    placeholder: true,
    placeholderFields: PLACEHOLDER_FIELDS,
    about: [PLACEHOLDER_DESCRIPTION],
    quotes: [],
    venues: [],
    photos: [],
    rider: [],
    bookingText: PLACEHOLDER_BOOKING,
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: The Donkey's Jaw",
  },
  {
    slug: "freedombird",
    title: "Freedombird",
    captionKey: "freedombirdText",   // the real caption line, from dictionaries book.freedombirdText (translated)
    heroImage: "/images/shows/show-freedombird.jpg",
    heroAlt: "Freedombird",
    placeholder: true,
    placeholderFields: PLACEHOLDER_FIELDS,
    about: [PLACEHOLDER_DESCRIPTION],
    quotes: [],
    venues: [],
    photos: [],
    rider: [],
    bookingText: PLACEHOLDER_BOOKING,
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: Freedombird",
  },
  {
    slug: "fox",
    title: "Fox Fire",
    captionKey: "foxText",   // the real caption line, from dictionaries book.foxText (translated)
    heroImage: "/images/shows/show-fox.jpg",
    heroAlt: "Fox Fire",
    placeholder: true,
    placeholderFields: PLACEHOLDER_FIELDS,
    about: [PLACEHOLDER_DESCRIPTION],
    quotes: [],
    venues: [],
    photos: [],
    rider: [],
    bookingText: PLACEHOLDER_BOOKING,
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: Fox Fire",
  },
  {
    slug: "myths",
    title: "Myths Unplugged",
    captionKey: "mythsText",   // the real caption line, from dictionaries book.mythsText (translated)
    heroImage: "/images/shows/show-myths.jpg",
    heroAlt: "Myths Unplugged",
    placeholder: true,
    placeholderFields: PLACEHOLDER_FIELDS,
    about: [PLACEHOLDER_DESCRIPTION],
    quotes: [],
    venues: [],
    photos: [],
    rider: [],
    bookingText: PLACEHOLDER_BOOKING,
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: Myths Unplugged",
  },
  {
    slug: "whistler",
    title: "The Whistler of Dreams",
    captionKey: "whistlerText",   // the real caption line, from dictionaries book.whistlerText (translated)
    heroImage: "/images/shows/show-whistler-photo.jpg",
    heroAlt: "The Whistler of Dreams",
    placeholder: true,
    placeholderFields: PLACEHOLDER_FIELDS,
    about: [PLACEHOLDER_DESCRIPTION],
    quotes: [],
    venues: [],
    photos: [],
    rider: [],
    bookingText: PLACEHOLDER_BOOKING,
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: The Whistler of Dreams",
  },
  {
    slug: "onlyyou",
    title: "Only You",
    captionKey: "onlyYouText",   // the real caption line, from dictionaries book.onlyYouText (translated)
    heroImage: "/images/shows/show-onlyyou.jpg",
    heroAlt: "Only You",
    placeholder: true,
    placeholderFields: PLACEHOLDER_FIELDS,
    about: [PLACEHOLDER_DESCRIPTION],
    quotes: [],
    venues: [],
    photos: [],
    rider: [],
    bookingText: PLACEHOLDER_BOOKING,
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: Only You",
  },
  {
    slug: "luck",
    title: "A Touch of Luck",
    captionKey: "luckText",   // the real caption line, from dictionaries book.luckText (translated)
    heroImage: "/images/shows/show-luck.jpg",
    heroAlt: "A Touch of Luck",
    placeholder: true,
    placeholderFields: PLACEHOLDER_FIELDS,
    about: [PLACEHOLDER_DESCRIPTION],
    quotes: [],
    venues: [],
    photos: [],
    rider: [],
    bookingText: PLACEHOLDER_BOOKING,
    bookingEmail: "erik@eriksjoholm.com",
    bookingSubject: "Booking enquiry: A Touch of Luck",
  },
];

/** Shows that have a page: the Stories list links these cards to /stories/[slug] (ids match ShowWindow's show ids). */
export const SHOW_PAGE_SLUGS: string[] = SHOW_PAGES.map((s) => s.slug);

export function getShowPage(slug: string): ShowPage | undefined {
  return SHOW_PAGES.find((s) => s.slug === slug);
}

/** The show with its copy in the visitor's language; any field without a translation keeps the English text. */
export function localizeShow(show: ShowPage, locale: string): ShowPage {
  const c = show.i18n?.[locale as ShowLocale];
  if (!c) return show;
  const same = (a: unknown[] | undefined, b: unknown[]) => !!a && a.length === b.length;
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
    bookingHeading: c.bookingHeading ?? show.bookingHeading,
    bookingText: c.bookingText ?? show.bookingText,
    heroAlt: c.heroAlt ?? show.heroAlt,
    photos: same(c.photoAlts, show.photos) ? show.photos.map((p, i) => ({ ...p, alt: c.photoAlts![i] })) : show.photos,
  };
}
