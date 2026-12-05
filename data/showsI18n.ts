// Show-page copy in sv/de/fi/fr/it/es/pt, merged over each show's own `i18n` by localizeShow() (data/shows.ts).
// Arrays are positional and follow the English entries; an empty string in photoAlts means "keep the entry from show.i18n".
// English stays the fallback for any field that is missing. Names, venues and the mailto subject are never translated.
import type { ShowCopy, ShowLocale } from "./shows";

export const SHOW_I18N: Record<string, Partial<Record<ShowLocale, ShowCopy>>> = {
  "donkey": {
    "sv": {
      "kind": "Berättande med levande musik",
      "tagline": "Vilka berättelser växte du upp med?",
      "intro": "Raphael Rodan tar Gamla testamentets berättelser om Kain och Abel, Simson och Delila och kung Saul, befriar dem från religionen och håller dem mot sitt eget liv. Erik spelar och sjunger vid hans sida.",
      "facts": "Duo · 60 minuter · engelska",
      "lead": "”För mig var det här berättelserna där Gud är den onde och kvinnor inte har någon annan plats än som ett revben som täcker en mans lungor: Gamla testamentets ökända berättelser.”",
      "about": [
        "Raphael Rodan berättar om att växa upp i dagens Israel, om att bli kär i sin första flickvän, vara svartsjuk på sin bror och bli avvisad av sin far. Han rör sig mellan salt humor och stunder av stort djup och använder de gamla sagorna för att tänka högt tillsammans med publiken om sådant som betyder lika mycket i dag som för tusentals år sedan.",
        "”Jag kunde inte låta bli att se hur de här berättelserna upprepar sig, gamla berättelser förklädda i nya kostymer… precis som kunskapens förbjudna frukt från Edens lustgård som sitter mitt i din iPhone.”",
        "Erik Sjøholm ackompanjerar berättandet med gitarr och sång, med en aning Leonard Cohen i luften."
      ],
      "creditRoles": [
        "Framförs av",
        "Regi",
        "Text",
        "Ytterligare författare",
        "Musik"
      ],
      "trailerTitle": "The Donkey's Jaw — del 1",
      "secondVideoTitle": "The Donkey's Jaw — hela föreställningen, på Mezrab i Amsterdam",
      "tourText": "Har spelats sedan 2021 i Nederländerna, Kroatien, Irland, Ungern och Tyskland.",
      "riderValues": [
        "Två artister: en berättare och en musiker",
        "60 minuter",
        "Engelska",
        "Tre svarta podier i L-form och en röd trästol, framför en mörk ridå",
        "Ett varmt ljus över främst scenens främre del, för en intim känsla",
        "Headset-mikrofon till berättaren; nylonsträngad gitarr och sång (Telefunken M80) genom en TC Helicon-pedal med två XLR-linjer till mixerbordet; en monitor"
      ],
      "riderNote": "Från arrangörens sida: en headset-mikrofon, ett mikrofonstativ, en jackkabel, fyra XLR-kablar, nätkablar och en monitor. Fullständig teknisk rider och presskit skickas på begäran.",
      "figureCaption": "Scenplan",
      "bookingHeading": "Ta med The Donkey's Jaw till din scen.",
      "bookingText": "Skriv med din lokal, dina datum och din publik, och be om presskit och teknisk rider."
    },
    "de": {
      "kind": "Storytelling mit Live-Musik",
      "tagline": "Mit welchen Geschichten bist du aufgewachsen?",
      "intro": "Raphael Rodan nimmt die Geschichten des Alten Testaments von Kain und Abel, Samson und Delila und König Saul, befreit sie von der Religion und hält sie neben sein eigenes Leben. Erik spielt und singt dazu.",
      "facts": "Duo · 60 Minuten · Englisch",
      "lead": "„Für mich waren das die Geschichten, in denen Gott der Bösewicht ist und Frauen nur als Rippe vorkommen, die einem Mann die Lunge bedeckt: die berüchtigten Geschichten des Alten Testaments.“",
      "about": [
        "Raphael Rodan erzählt vom Aufwachsen im heutigen Israel, vom Verliebtsein in seine erste Freundin, von der Eifersucht auf seinen Bruder und davon, vom Vater zurückgewiesen zu werden. Zwischen salzigem Humor und Momenten grosser Tiefe nutzt er die alten Geschichten, um gemeinsam mit dem Publikum laut über Dinge nachzudenken, die heute so wichtig sind wie vor Tausenden von Jahren.",
        "„Ich konnte nicht anders, als zu sehen, wie sich diese Geschichten wiederholen, alte Geschichten in neuen Kostümen … genau wie die verbotene Frucht der Erkenntnis aus dem Garten Eden, die mitten in deinem iPhone sitzt.“",
        "Erik Sjøholm begleitet das Erzählen mit Gitarre und Gesang, mit einem Hauch von Leonard Cohen in der Luft."
      ],
      "creditRoles": [
        "Gespielt von",
        "Regie",
        "Text",
        "Zusätzlicher Autor",
        "Musik"
      ],
      "trailerTitle": "The Donkey's Jaw — Teil 1",
      "secondVideoTitle": "The Donkey's Jaw — die ganze Show, im Mezrab, Amsterdam",
      "tourText": "Seit 2021 aufgeführt in den Niederlanden, Kroatien, Irland, Ungarn und Deutschland.",
      "riderValues": [
        "Zwei Künstler: ein Erzähler und ein Musiker",
        "60 Minuten",
        "Englisch",
        "Drei schwarze Podeste in L-Form und ein roter Holzstuhl, vor einem dunklen Vorhang",
        "Ein warmes Licht, vor allem im vorderen Bühnenbereich, für eine intime Stimmung",
        "Headset-Mikrofon für den Erzähler; Nylonsaiten-Gitarre und Gesang (Telefunken M80) über ein TC-Helicon-Pedal mit zwei XLR-Leitungen zum Pult; ein Monitor"
      ],
      "riderNote": "Vom Veranstalter: ein Headset-Mikrofon, ein Mikrofonständer, ein Klinkenkabel, vier XLR-Kabel, Stromkabel und ein Monitor. Der vollständige technische Rider und das Presskit werden auf Anfrage geschickt.",
      "figureCaption": "Bühnenplan",
      "bookingHeading": "Hol The Donkey's Jaw auf deine Bühne.",
      "bookingText": "Schreib mir mit deinem Veranstaltungsort, deinen Daten und deinem Publikum, und frag nach Presskit und technischem Rider."
    },
    "fi": {
      "kind": "Tarinankerrontaa ja live-musiikkia",
      "tagline": "Millaisten tarinoiden parissa kasvoit?",
      "intro": "Raphael Rodan ottaa Vanhan testamentin kertomukset Kainista ja Abelista, Simsonista ja Delilasta sekä kuningas Saulista, riisuu ne uskonnosta ja asettaa ne oman elämänsä rinnalle. Erik soittaa ja laulaa mukana.",
      "facts": "Duo · 60 minuuttia · englanti",
      "lead": "”Minulle nämä olivat tarinoita, joissa Jumala on konna ja naisilla ei ole muuta paikkaa kuin kylkiluu, joka peittää miehen keuhkot: Vanhan testamentin pahamaineiset tarinat.”",
      "about": [
        "Raphael Rodan kertoo kasvamisesta nykyajan Israelissa, ensimmäiseen tyttöystävään rakastumisesta, veljelle kateelliseksi tulemisesta ja isän hylkäämäksi joutumisesta. Suolaisen huumorin ja suuren syvyyden hetkien välillä hän käyttää vanhoja tarinoita ajatellakseen yleisön kanssa ääneen asioista, jotka merkitsevät yhtä paljon tänään kuin tuhansia vuosia sitten.",
        "”En voinut olla näkemättä, kuinka nämä tarinat toistavat itseään, vanhat tarinat uusiin pukuihin naamioituina… aivan kuten Eedenin puutarhan kielletty tiedon hedelmä, joka istuu keskellä iPhoneasi.”",
        "Erik Sjøholm säestää kerrontaa kitaralla ja laululla, ilmassa häivähdys Leonard Cohenia."
      ],
      "creditRoles": [
        "Esittäjät",
        "Ohjaus",
        "Käsikirjoitus",
        "Lisäkirjoittaja",
        "Musiikki"
      ],
      "trailerTitle": "The Donkey's Jaw — osa 1",
      "secondVideoTitle": "The Donkey's Jaw — koko esitys, Mezrabissa Amsterdamissa",
      "tourText": "Esitetty vuodesta 2021 Alankomaissa, Kroatiassa, Irlannissa, Unkarissa ja Saksassa.",
      "riderValues": [
        "Kaksi esiintyjää: kertoja ja muusikko",
        "60 minuuttia",
        "Englanti",
        "Kolme mustaa korokelavaa L-muodossa ja punainen puutuoli tumman verhon edessä",
        "Lämmin valo lähinnä lavan etuosassa, intiimiä tunnelmaa varten",
        "Headset-mikrofoni kertojalle; nylonkielinen kitara ja laulu (Telefunken M80) TC Helicon -pedaalin kautta kahdella XLR-linjalla miksauspöytään; yksi monitori"
      ],
      "riderNote": "Paikan puolesta: headset-mikrofoni, mikrofoniteline, jakkikaapeli, neljä XLR-kaapelia, jatkojohdot ja monitori. Täydellinen tekninen raideri ja lehdistökansio lähetetään pyynnöstä.",
      "figureCaption": "Lavakaavio",
      "bookingHeading": "Tuo The Donkey's Jaw lavallesi.",
      "bookingText": "Kirjoita minulle esityspaikkasi, päivämääräsi ja yleisösi kanssa, ja pyydä lehdistökansio ja tekninen raideri."
    },
    "fr": {
      "kind": "Récit et musique live",
      "tagline": "Quelles histoires ont bercé ton enfance ?",
      "intro": "Raphael Rodan reprend les récits de l'Ancien Testament sur Caïn et Abel, Samson et Dalila, le roi Saül, les dépouille de toute religion et les place à côté de sa propre vie. Erik l'accompagne à la guitare et au chant.",
      "facts": "Duo · 60 minutes · en anglais",
      "lead": "« Pour moi, c'étaient des histoires où Dieu est le méchant et où les femmes n'ont d'autre place qu'une côte qui protège les poumons de l'homme : les récits les plus mal famés de l'Ancien Testament. »",
      "about": [
        "Raphael Rodan raconte son enfance dans l'Israël d'aujourd'hui, son premier amour, la jalousie envers son frère et l'abandon par son père. Entre humour piquant et moments de grande profondeur, il se sert des vieux récits pour réfléchir à voix haute avec le public à des choses qui comptent autant aujourd'hui qu'il y a des milliers d'années.",
        "« Je ne pouvais m'empêcher de voir comment ces histoires se répètent, les vieux récits déguisés en habits neufs… comme le fruit défendu de la connaissance du jardin d'Éden, posé au milieu de ton iPhone. »",
        "Erik Sjøholm accompagne le récit à la guitare et au chant, avec un souffle de Leonard Cohen dans l'air."
      ],
      "creditRoles": [
        "Interprètes",
        "Mise en scène",
        "Texte",
        "Texte additionnel",
        "Musique"
      ],
      "trailerTitle": "The Donkey's Jaw — partie 1",
      "secondVideoTitle": "The Donkey's Jaw — spectacle complet, au Mezrab à Amsterdam",
      "tourText": "Joué depuis 2021 aux Pays-Bas, en Croatie, en Irlande, en Hongrie et en Allemagne.",
      "riderValues": [
        "Deux interprètes : un conteur et un musicien",
        "60 minutes",
        "Anglais",
        "Trois praticables noirs en L et une chaise en bois rouge devant un rideau sombre",
        "Lumière chaude, surtout à l'avant-scène, pour une atmosphère intime",
        "Micro-casque pour le conteur ; guitare classique et voix (Telefunken M80) via une pédale TC Helicon sur deux lignes XLR vers la console ; un retour de scène"
      ],
      "riderNote": "Fourni par le lieu : micro-casque, pied de micro, câble jack, quatre câbles XLR, rallonges et un retour de scène. La fiche technique complète et le dossier de presse sont envoyés sur demande.",
      "figureCaption": "Plan de scène",
      "bookingHeading": "Accueille The Donkey's Jaw sur ta scène.",
      "bookingText": "Écris-moi avec ton lieu, tes dates et ton public, et demande le dossier de presse et la fiche technique."
    },
    "it": {
      "kind": "Narrazione e musica dal vivo",
      "tagline": "Con quali storie sei cresciuto?",
      "intro": "Raphael Rodan prende i racconti dell'Antico Testamento su Caino e Abele, Sansone e Dalila, re Saul, li spoglia di ogni religione e li affianca alla propria vita. Erik accompagna con la chitarra e la voce.",
      "facts": "Duo · 60 minuti · in inglese",
      "lead": "«Per me erano storie in cui Dio è il cattivo e le donne non hanno altro posto che una costola che protegge i polmoni dell'uomo: i racconti più malfamati dell'Antico Testamento.»",
      "about": [
        "Raphael Rodan racconta la sua infanzia nell'Israele di oggi, il primo amore, la gelosia verso il fratello e l'abbandono da parte del padre. Tra umorismo pungente e momenti di grande profondità, usa le vecchie storie per riflettere ad alta voce con il pubblico su cose che contano oggi quanto migliaia di anni fa.",
        "«Non potevo fare a meno di vedere come queste storie si ripetono, vecchi racconti travestiti con abiti nuovi… proprio come il frutto proibito della conoscenza del giardino dell'Eden, seduto in mezzo al tuo iPhone.»",
        "Erik Sjøholm accompagna il racconto con la chitarra e la voce, con un soffio di Leonard Cohen nell'aria."
      ],
      "creditRoles": [
        "Interpreti",
        "Regia",
        "Testo",
        "Testo aggiuntivo",
        "Musica"
      ],
      "trailerTitle": "The Donkey's Jaw — parte 1",
      "secondVideoTitle": "The Donkey's Jaw — spettacolo completo, al Mezrab di Amsterdam",
      "tourText": "In scena dal 2021 nei Paesi Bassi, in Croazia, Irlanda, Ungheria e Germania.",
      "riderValues": [
        "Due interpreti: un narratore e un musicista",
        "60 minuti",
        "Inglese",
        "Tre pedane nere a L e una sedia di legno rossa davanti a un sipario scuro",
        "Luce calda, soprattutto sul davanti del palco, per un'atmosfera intima",
        "Microfono ad archetto per il narratore; chitarra classica e voce (Telefunken M80) tramite un pedale TC Helicon su due linee XLR al mixer; un monitor"
      ],
      "riderNote": "A cura del luogo: microfono ad archetto, asta microfonica, cavo jack, quattro cavi XLR, prolunghe e un monitor. La scheda tecnica completa e la cartella stampa si inviano su richiesta.",
      "figureCaption": "Pianta del palco",
      "bookingHeading": "Porta The Donkey's Jaw sul tuo palco.",
      "bookingText": "Scrivimi con il tuo luogo, le tue date e il tuo pubblico, e chiedi la cartella stampa e la scheda tecnica."
    },
    "es": {
      "kind": "Narración y música en directo",
      "tagline": "¿Con qué historias creciste?",
      "intro": "Raphael Rodan toma los relatos del Antiguo Testamento sobre Caín y Abel, Sansón y Dalila, el rey Saúl, los despoja de toda religión y los pone junto a su propia vida. Erik acompaña con guitarra y voz.",
      "facts": "Dúo · 60 minutos · en inglés",
      "lead": "«Para mí eran historias en las que Dios es el villano y las mujeres no tienen más lugar que una costilla que protege los pulmones del hombre: los relatos más infames del Antiguo Testamento.»",
      "about": [
        "Raphael Rodan cuenta cómo creció en el Israel de hoy, su primer amor, los celos hacia su hermano y el abandono de su padre. Entre humor mordaz y momentos de gran hondura, usa los viejos relatos para pensar en voz alta con el público sobre cosas que importan hoy tanto como hace miles de años.",
        "«No podía evitar ver cómo estas historias se repiten, relatos viejos disfrazados con ropa nueva… igual que el fruto prohibido del conocimiento del jardín del Edén, sentado en medio de tu iPhone.»",
        "Erik Sjøholm acompaña la narración con guitarra y voz, con un aire de Leonard Cohen en el ambiente."
      ],
      "creditRoles": [
        "Intérpretes",
        "Dirección",
        "Texto",
        "Texto adicional",
        "Música"
      ],
      "trailerTitle": "The Donkey's Jaw — parte 1",
      "secondVideoTitle": "The Donkey's Jaw — espectáculo completo, en el Mezrab de Ámsterdam",
      "tourText": "Se representa desde 2021 en los Países Bajos, Croacia, Irlanda, Hungría y Alemania.",
      "riderValues": [
        "Dos intérpretes: un narrador y un músico",
        "60 minutos",
        "Inglés",
        "Tres tarimas negras en forma de L y una silla de madera roja ante una cortina oscura",
        "Luz cálida, sobre todo en la parte delantera del escenario, para una atmósfera íntima",
        "Micrófono de diadema para el narrador; guitarra clásica y voz (Telefunken M80) mediante un pedal TC Helicon por dos líneas XLR a la mesa de mezclas; un monitor"
      ],
      "riderNote": "A cargo del recinto: micrófono de diadema, pie de micrófono, cable jack, cuatro cables XLR, alargadores y un monitor. La ficha técnica completa y el dossier de prensa se envían a petición.",
      "figureCaption": "Plano del escenario",
      "bookingHeading": "Lleva The Donkey's Jaw a tu escenario.",
      "bookingText": "Escríbeme con tu recinto, tus fechas y tu público, y pide el dossier de prensa y la ficha técnica."
    },
    "pt": {
      "kind": "Narração e música ao vivo",
      "tagline": "Com que histórias cresceste?",
      "intro": "Raphael Rodan pega nas narrativas do Antigo Testamento sobre Caim e Abel, Sansão e Dalila, o rei Saul, despe-as de toda a religião e coloca-as ao lado da sua própria vida. Erik acompanha com guitarra e voz.",
      "facts": "Duo · 60 minutos · em inglês",
      "lead": "«Para mim, eram histórias em que Deus é o vilão e as mulheres não têm outro lugar senão uma costela que protege os pulmões do homem: as narrativas mais mal-afamadas do Antigo Testamento.»",
      "about": [
        "Raphael Rodan conta como cresceu no Israel de hoje, o primeiro amor, o ciúme do irmão e o abandono do pai. Entre humor cortante e momentos de grande profundidade, usa as velhas histórias para pensar em voz alta com o público sobre coisas que importam hoje tanto como há milhares de anos.",
        "«Não conseguia deixar de ver como estas histórias se repetem, velhas narrativas disfarçadas com roupas novas… tal como o fruto proibido do conhecimento do jardim do Éden, sentado no meio do teu iPhone.»",
        "Erik Sjøholm acompanha a narração com guitarra e voz, com um sopro de Leonard Cohen no ar."
      ],
      "creditRoles": [
        "Intérpretes",
        "Encenação",
        "Texto",
        "Texto adicional",
        "Música"
      ],
      "trailerTitle": "The Donkey's Jaw — parte 1",
      "secondVideoTitle": "The Donkey's Jaw — espetáculo completo, no Mezrab em Amesterdão",
      "tourText": "Apresentado desde 2021 nos Países Baixos, na Croácia, na Irlanda, na Hungria e na Alemanha.",
      "riderValues": [
        "Dois intérpretes: um narrador e um músico",
        "60 minutos",
        "Inglês",
        "Três praticáveis pretos em L e uma cadeira de madeira vermelha diante de uma cortina escura",
        "Luz quente, sobretudo na frente do palco, para uma atmosfera íntima",
        "Microfone de cabeça para o narrador; guitarra clássica e voz (Telefunken M80) através de um pedal TC Helicon em duas linhas XLR para a mesa de mistura; um monitor"
      ],
      "riderNote": "A cargo do local: microfone de cabeça, suporte de microfone, cabo jack, quatro cabos XLR, extensões e um monitor. A ficha técnica completa e o dossiê de imprensa são enviados a pedido.",
      "figureCaption": "Planta do palco",
      "bookingHeading": "Leva The Donkey's Jaw ao teu palco.",
      "bookingText": "Escreve-me com o teu local, as tuas datas e o teu público, e pede o dossiê de imprensa e a ficha técnica."
    }
  },
  "freedombird": {
    "sv": {
      "kind": "En tvåspråkig berättarkonsert för barn och familjer",
      "tagline": "Man kan tysta en sångare. Man kan inte tysta sången.",
      "intro": "The Bird That Would Not Stop Singing: berättelser på tyska och engelska, sånger live och en refräng utan ord som hela rummet till slut sjunger med i. Med Kathleen Rappolt.",
      "facts": "Duo · Cirka 60 minuter · tyska och engelska · Från 8 år",
      "lead": "En jägare hör en gyllene fågel sjunga högt uppe i ett träd, och dess sång är ett hån: na-na-na-na-na-na.",
      "about": [
        "Han skjuter den, och sången fortsätter. Han kokar den, och sången stiger upp ur grytan. Han begraver den, och sången kommer upp genom jorden. Till slut stänger han in det som är kvar i en låda och kastar den i floden. Långt nedströms hittar barn lådan och öppnar den, och gyllene fåglar flyger upp, alla med samma sång.",
        "Kring den här sagan berättar Kathleen Rappolt om sin fjädersamling, där varje fjäder har sin egen historia, och om köpmannen och papegojan. Erik berättar en sann historia från barndomens somrar på ett skär i Finland: en mås med en ring på benet som visade sig tillbringa varje vinter i Bryssel, en pappa som ringmärkte fåglar och en pojke som drömde om att flyga och senare gjorde det, som paraglidingpilot.",
        "De två språken översätts inte rad för rad. Kathleen berättar på tyska, Erik sjunger och berättar på engelska, och na-na-na-refrängen tillhör inget språk alls. Mot slutet är publiken fåglarna.",
        "Efter ”The Freedom Bird” så som David Holt berättar den, som hörde den av en pojke i Chiang Mai i Thailand 1971."
      ],
      "tourText": "Hade premiär som avslutande föreställning på International Children's Book Festival på DAI Heidelberg den 11 oktober 2026.",
      "riderValues": [
        "Två artister: en berättare och en sångare med gitarr",
        "Cirka 60 minuter",
        "Tyska och engelska",
        "Ett rum med bra akustik och fri sikt mot scenen, som kan bli riktigt tyst",
        "All musik är live och akustisk; publikens röster är en del av den"
      ],
      "songNotes": [
        "Traditionell tysk sång om en jägare och en sjungande fågel. Öppnar och avslutar föreställningen.",
        "Efter papegojans saga. Alla spelar döda och flyger sedan upp på ett, två, tre.",
        "Efter Eriks egen berättelse. Alla sjunger refrängen: runt och runt, högre och högre.",
        "När fåglarna flyger ut ur lådan: ”I am the freedom bird, no one can silence me.”"
      ],
      "creditRoles": [
        "Berättande (tyska)",
        "Sånger, musik och berättande (engelska)"
      ],
      "audience": "Barn och familjer, från 8 år. Yngre syskon och vuxna hänger med.",
      "bookingHeading": "Ta med Freedombird till din scen.",
      "bookingText": "Skriv med din lokal, dina datum och din publik."
    },
    "de": {
      "kind": "Ein zweisprachiges Erzählkonzert für Kinder und Familien",
      "tagline": "Man kann eine Sängerin zum Schweigen bringen. Das Lied nicht.",
      "intro": "The Bird That Would Not Stop Singing: Geschichten auf Deutsch und Englisch, Live-Lieder und ein Refrain ohne Worte, den am Ende der ganze Raum singt. Mit Kathleen Rappolt.",
      "facts": "Duo · Etwa 60 Minuten · Deutsch und Englisch · Ab 8 Jahren",
      "lead": "Ein Jäger hört einen goldenen Vogel hoch oben in einem Baum singen, und sein Lied ist ein Spott: na-na-na-na-na-na.",
      "about": [
        "Er schiesst ihn, und das Lied geht weiter. Er kocht ihn, und das Lied steigt aus dem Topf auf. Er vergräbt ihn, und das Lied kommt durch die Erde herauf. Schliesslich sperrt er, was übrig ist, in eine Kiste und wirft sie in den Fluss. Weit flussabwärts finden Kinder die Kiste und öffnen sie, und goldene Vögel fliegen auf, alle mit demselben Lied.",
        "Rund um dieses Märchen erzählt Kathleen Rappolt von ihrer Federsammlung, in der jede Feder ihre eigene Geschichte hat, und vom Kaufmann und vom Papagei. Erik erzählt eine wahre Geschichte aus den Kindheitssommern auf einer Schäre in Finnland: eine Möwe mit einem Ring am Bein, die jeden Winter in Brüssel verbrachte, ein Vater, der Vögel beringte, und ein Junge, der vom Fliegen träumte und es später tat, als Gleitschirmpilot.",
        "Die beiden Sprachen werden nicht Zeile für Zeile übersetzt. Kathleen erzählt auf Deutsch, Erik singt und erzählt auf Englisch, und der Na-na-na-Refrain gehört gar keiner Sprache. Am Ende ist das Publikum die Vögel.",
        "Nach „The Freedom Bird“, wie David Holt es erzählt, der es 1971 von einem Jungen in Chiang Mai, Thailand, gehört hat."
      ],
      "tourText": "Erstmals aufgeführt als Abschlussshow des Internationalen Kinderbuchfestivals im DAI Heidelberg, am 11. Oktober 2026.",
      "riderValues": [
        "Zwei Künstler: eine Erzählerin und ein Sänger mit Gitarre",
        "Etwa 60 Minuten",
        "Deutsch und Englisch",
        "Ein Raum mit guter Akustik und freier Sicht auf die Bühne, in dem es richtig still werden kann",
        "Alle Musik ist live und akustisch; die Stimmen des Publikums gehören dazu"
      ],
      "songNotes": [
        "Traditionelles deutsches Lied über einen Jäger und einen singenden Vogel. Eröffnet und beschliesst die Show.",
        "Nach der Geschichte vom Papagei. Alle stellen sich tot und fliegen dann auf eins, zwei, drei auf.",
        "Nach Eriks eigener Geschichte. Alle singen den Refrain: round and around, higher and higher.",
        "Wenn die Vögel aus der Kiste fliegen: „I am the freedom bird, no one can silence me.“"
      ],
      "creditRoles": [
        "Erzählen (Deutsch)",
        "Lieder, Musik und Erzählen (Englisch)"
      ],
      "audience": "Kinder und Familien, ab 8 Jahren. Jüngere Geschwister und Erwachsene kommen gut mit.",
      "bookingHeading": "Hol Freedombird auf deine Bühne.",
      "bookingText": "Schreib mir mit deinem Veranstaltungsort, deinen Daten und deinem Publikum."
    },
    "fi": {
      "kind": "Kaksikielinen tarinakonsertti lapsille ja perheille",
      "tagline": "Laulajan voi vaientaa. Laulua ei voi.",
      "intro": "The Bird That Would Not Stop Singing: tarinoita saksaksi ja englanniksi, live-lauluja ja sanaton kertosäe, jota koko sali lopulta laulaa. Mukana Kathleen Rappolt.",
      "facts": "Duo · Noin 60 minuuttia · saksa ja englanti · Yli 8-vuotiaille",
      "lead": "Metsästäjä kuulee kultaisen linnun laulavan korkealla puussa, ja sen laulu on pilkkaa: na-na-na-na-na-na.",
      "about": [
        "Hän ampuu sen, ja laulu jatkuu. Hän keittää sen, ja laulu nousee padasta. Hän hautaa sen, ja laulu nousee maan läpi. Lopulta hän sulkee jäljelle jääneen laatikkoon ja heittää sen jokeen. Kaukana alavirrassa lapset löytävät laatikon ja avaavat sen, ja kultaisia lintuja lentää ylös, kaikki laulavat samaa laulua.",
        "Tämän sadun ympärille Kathleen Rappolt kertoo höyhenkokoelmastaan, jossa jokaisella höyhenellä on oma tarinansa, sekä kauppiaasta ja papukaijasta. Erik kertoo tositarinan lapsuuden kesistä luodolla Suomessa: lokista, jonka jalassa oli rengas ja joka osoittautui viettävän jokaisen talven Brysselissä, isästä, joka rengasti lintuja, ja pojasta, joka uneksi lentämisestä ja teki sen myöhemmin riippuliitäjänä.",
        "Kahta kieltä ei käännetä rivi riviltä. Kathleen kertoo saksaksi, Erik laulaa ja kertoo englanniksi, ja na-na-na-kertosäe ei kuulu millekään kielelle. Lopussa yleisö on linnut.",
        "Mukaelma ”The Freedom Bird” -tarinasta, sellaisena kuin David Holt sen kertoo; hän kuuli sen pojalta Chiang Maissa Thaimaassa vuonna 1971."
      ],
      "tourText": "Esitettiin ensimmäisen kerran Kansainvälisen lastenkirjafestivaalin päätösesityksenä DAI Heidelbergissä 11. lokakuuta 2026.",
      "riderValues": [
        "Kaksi esiintyjää: kertoja ja laulaja kitaran kanssa",
        "Noin 60 minuuttia",
        "Saksa ja englanti",
        "Tila, jossa on hyvä akustiikka ja esteetön näkymä lavalle ja jossa voi tulla aivan hiljaiseksi",
        "Kaikki musiikki on live-esitettyä ja akustista; yleisön äänet ovat osa sitä"
      ],
      "songNotes": [
        "Perinteinen saksalainen laulu metsästäjästä ja laulavasta linnusta. Avaa ja päättää esityksen.",
        "Papukaijan tarinan jälkeen. Kaikki leikkivät kuollutta ja lentävät sitten ylös laskennalla yksi, kaksi, kolme.",
        "Erikin oman tarinan jälkeen. Kaikki laulavat kertosäkeen: round and around, higher and higher.",
        "Kun linnut lentävät ulos laatikosta: ”I am the freedom bird, no one can silence me.”"
      ],
      "creditRoles": [
        "Tarinankerronta (saksa)",
        "Laulut, musiikki ja tarinankerronta (englanti)"
      ],
      "audience": "Lapset ja perheet, yli 8-vuotiaat. Nuoremmat sisarukset ja aikuiset pysyvät mukana.",
      "bookingHeading": "Tuo Freedombird lavallesi.",
      "bookingText": "Kirjoita minulle esityspaikkasi, päivämääräsi ja yleisösi kanssa."
    },
    "fr": {
      "kind": "Concert-récit bilingue pour enfants et familles",
      "tagline": "On peut faire taire un chanteur. Pas son chant.",
      "intro": "The Bird That Would Not Stop Singing : des histoires en allemand et en anglais, des chansons live et un refrain sans paroles que toute la salle finit par chanter. Avec Kathleen Rappolt.",
      "facts": "Duo · Environ 60 minutes · allemand et anglais · Dès 8 ans",
      "lead": "Un chasseur entend un oiseau doré chanter tout en haut d'un arbre, et son chant est une moquerie : na-na-na-na-na-na.",
      "about": [
        "Il lui tire dessus, et le chant continue. Il le fait cuire, et le chant monte de la marmite. Il l'enterre, et le chant remonte à travers la terre. Finalement, il enferme ce qui reste dans une boîte et la jette dans la rivière. Loin en aval, des enfants trouvent la boîte et l'ouvrent, et des oiseaux dorés s'envolent, tous chantant la même chanson.",
        "Autour de ce conte, Kathleen Rappolt parle de sa collection de plumes, dont chacune a son histoire, ainsi que d'un marchand et d'un perroquet. Erik raconte une histoire vraie : des étés d'enfance sur un îlot en Finlande, une mouette baguée qui passait chaque hiver à Bruxelles, un père qui baguait les oiseaux et un garçon qui rêvait de voler et qui l'a fait plus tard en deltaplane.",
        "Les deux langues ne sont pas traduites ligne à ligne. Kathleen raconte en allemand, Erik chante et raconte en anglais, et le refrain na-na-na n'appartient à aucune langue. À la fin, le public est les oiseaux.",
        "Adapté de « The Freedom Bird », tel que le raconte David Holt, qui l'a entendu d'un garçon à Chiang Mai, en Thaïlande, en 1971."
      ],
      "tourText": "Créé en clôture du Festival international du livre pour enfants au DAI Heidelberg le 11 octobre 2026.",
      "riderValues": [
        "Deux interprètes : une conteuse et un chanteur à la guitare",
        "Environ 60 minutes",
        "Allemand et anglais",
        "Un lieu à la bonne acoustique, avec une vue dégagée sur la scène, où le silence est possible",
        "Toute la musique est live et acoustique ; les voix du public en font partie"
      ],
      "songNotes": [
        "Chanson traditionnelle allemande sur le chasseur et l'oiseau chanteur. Ouvre et clôt le spectacle.",
        "Après l'histoire du perroquet. Tout le monde fait le mort, puis s'envole en comptant un, deux, trois.",
        "Après l'histoire personnelle d'Erik. Tout le monde chante le refrain : round and around, higher and higher.",
        "Quand les oiseaux sortent de la boîte : « I am the freedom bird, no one can silence me. »"
      ],
      "creditRoles": [
        "Récit (allemand)",
        "Chansons, musique et récit (anglais)"
      ],
      "audience": "Enfants et familles, dès 8 ans. Les plus jeunes frères et sœurs et les adultes suivent aussi.",
      "bookingHeading": "Accueille Freedombird sur ta scène.",
      "bookingText": "Écris-moi avec ton lieu, tes dates et ton public."
    },
    "it": {
      "kind": "Concerto-racconto bilingue per bambini e famiglie",
      "tagline": "Si può far tacere un cantante. Non il suo canto.",
      "intro": "The Bird That Would Not Stop Singing: storie in tedesco e in inglese, canzoni dal vivo e un ritornello senza parole che alla fine canta tutta la sala. Con Kathleen Rappolt.",
      "facts": "Duo · Circa 60 minuti · tedesco e inglese · Dagli 8 anni",
      "lead": "Un cacciatore sente un uccello dorato cantare in cima a un albero, e il suo canto è una presa in giro: na-na-na-na-na-na.",
      "about": [
        "Gli spara, e il canto continua. Lo cuoce, e il canto sale dalla pentola. Lo seppellisce, e il canto risale dalla terra. Alla fine chiude ciò che resta in una scatola e la getta nel fiume. Lontano, a valle, dei bambini trovano la scatola e la aprono, e degli uccelli dorati volano via, tutti con la stessa canzone.",
        "Intorno a questa fiaba Kathleen Rappolt racconta della sua collezione di piume, ognuna con la sua storia, di un mercante e di un pappagallo. Erik racconta una storia vera: le estati d'infanzia su un isolotto in Finlandia, un gabbiano con un anello alla zampa che trascorreva ogni inverno a Bruxelles, un padre che inanellava gli uccelli e un ragazzo che sognava di volare e più tardi l'ha fatto con il deltaplano.",
        "Le due lingue non vengono tradotte riga per riga. Kathleen racconta in tedesco, Erik canta e racconta in inglese, e il ritornello na-na-na non appartiene a nessuna lingua. Alla fine, il pubblico sono gli uccelli.",
        "Adattato da «The Freedom Bird», come lo racconta David Holt, che lo sentì da un ragazzo a Chiang Mai, in Thailandia, nel 1971."
      ],
      "tourText": "Presentato per la prima volta come spettacolo di chiusura del Festival internazionale del libro per bambini al DAI Heidelberg l'11 ottobre 2026.",
      "riderValues": [
        "Due interpreti: una narratrice e un cantante con la chitarra",
        "Circa 60 minuti",
        "Tedesco e inglese",
        "Un luogo con una buona acustica e piena visibilità sul palco, dove si possa fare silenzio",
        "Tutta la musica è dal vivo e acustica; le voci del pubblico ne fanno parte"
      ],
      "songNotes": [
        "Canto tradizionale tedesco sul cacciatore e l'uccello canterino. Apre e chiude lo spettacolo.",
        "Dopo la storia del pappagallo. Tutti fanno i morti, poi volano via contando uno, due, tre.",
        "Dopo la storia personale di Erik. Tutti cantano il ritornello: round and around, higher and higher.",
        "Quando gli uccelli escono dalla scatola: «I am the freedom bird, no one can silence me.»"
      ],
      "creditRoles": [
        "Narrazione (tedesco)",
        "Canzoni, musica e narrazione (inglese)"
      ],
      "audience": "Bambini e famiglie, dagli 8 anni. Fratellini più piccoli e adulti restano coinvolti.",
      "bookingHeading": "Porta Freedombird sul tuo palco.",
      "bookingText": "Scrivimi con il tuo luogo, le tue date e il tuo pubblico."
    },
    "es": {
      "kind": "Concierto-relato bilingüe para niños y familias",
      "tagline": "Se puede silenciar a un cantante. No su canto.",
      "intro": "The Bird That Would Not Stop Singing: historias en alemán e inglés, canciones en directo y un estribillo sin palabras que al final canta toda la sala. Con Kathleen Rappolt.",
      "facts": "Dúo · Unos 60 minutos · alemán e inglés · A partir de 8 años",
      "lead": "Un cazador oye cantar a un pájaro dorado en lo alto de un árbol, y su canto es una burla: na-na-na-na-na-na.",
      "about": [
        "Le dispara, y el canto continúa. Lo cuece, y el canto sube de la olla. Lo entierra, y el canto brota de la tierra. Al final encierra lo que queda en una caja y la tira al río. Lejos, río abajo, unos niños encuentran la caja y la abren, y salen volando pájaros dorados, todos con la misma canción.",
        "En torno a este cuento, Kathleen Rappolt habla de su colección de plumas, cada una con su historia, de un mercader y de un loro. Erik cuenta una historia real: veranos de infancia en un islote de Finlandia, una gaviota con una anilla en la pata que pasaba cada invierno en Bruselas, un padre que anillaba aves y un niño que soñaba con volar y más tarde lo hizo en ala delta.",
        "Las dos lenguas no se traducen línea por línea. Kathleen cuenta en alemán, Erik canta y cuenta en inglés, y el estribillo na-na-na no pertenece a ningún idioma. Al final, el público son los pájaros.",
        "Adaptado de «The Freedom Bird», tal como lo cuenta David Holt, que lo oyó de un niño en Chiang Mai, Tailandia, en 1971."
      ],
      "tourText": "Estrenado como función de clausura del Festival Internacional del Libro Infantil en el DAI Heidelberg el 11 de octubre de 2026.",
      "riderValues": [
        "Dos intérpretes: una narradora y un cantante con guitarra",
        "Unos 60 minutos",
        "Alemán e inglés",
        "Un espacio con buena acústica y visibilidad total del escenario, donde se pueda guardar silencio",
        "Toda la música es en directo y acústica; las voces del público forman parte de ella"
      ],
      "songNotes": [
        "Canción tradicional alemana sobre el cazador y el pájaro cantor. Abre y cierra el espectáculo.",
        "Después del cuento del loro. Todos se hacen los muertos y luego echan a volar contando uno, dos, tres.",
        "Después de la historia personal de Erik. Todos cantan el estribillo: round and around, higher and higher.",
        "Cuando los pájaros salen de la caja: «I am the freedom bird, no one can silence me.»"
      ],
      "creditRoles": [
        "Narración (alemán)",
        "Canciones, música y narración (inglés)"
      ],
      "audience": "Niños y familias, a partir de 8 años. Los hermanos menores y los adultos se quedan enganchados.",
      "bookingHeading": "Lleva Freedombird a tu escenario.",
      "bookingText": "Escríbeme con tu recinto, tus fechas y tu público."
    },
    "pt": {
      "kind": "Concerto-narrativa bilingue para crianças e famílias",
      "tagline": "Pode calar-se um cantor. Não o seu canto.",
      "intro": "The Bird That Would Not Stop Singing: histórias em alemão e inglês, canções ao vivo e um refrão sem palavras que a sala inteira acaba por cantar. Com Kathleen Rappolt.",
      "facts": "Duo · Cerca de 60 minutos · alemão e inglês · A partir dos 8 anos",
      "lead": "Um caçador ouve um pássaro dourado cantar no alto de uma árvore, e o seu canto é uma troça: na-na-na-na-na-na.",
      "about": [
        "Dispara-lhe, e o canto continua. Coze-o, e o canto sobe da panela. Enterra-o, e o canto sobe através da terra. Por fim, fecha o que resta numa caixa e atira-a ao rio. Longe, rio abaixo, umas crianças encontram a caixa e abrem-na, e pássaros dourados levantam voo, todos com a mesma canção.",
        "À volta deste conto, Kathleen Rappolt fala da sua coleção de penas, cada uma com a sua história, de um mercador e de um papagaio. Erik conta uma história verdadeira: verões de infância num ilhéu na Finlândia, uma gaivota com uma anilha na pata que passava todos os invernos em Bruxelas, um pai que anilhava aves e um rapaz que sonhava voar e mais tarde o fez de asa-delta.",
        "As duas línguas não são traduzidas linha a linha. Kathleen conta em alemão, Erik canta e conta em inglês, e o refrão na-na-na não pertence a nenhuma língua. No fim, o público são os pássaros.",
        "Adaptado de «The Freedom Bird», tal como o conta David Holt, que o ouviu de um rapaz em Chiang Mai, na Tailândia, em 1971."
      ],
      "tourText": "Estreado como espetáculo de encerramento do Festival Internacional do Livro Infantil no DAI Heidelberg a 11 de outubro de 2026.",
      "riderValues": [
        "Dois intérpretes: uma narradora e um cantor com guitarra",
        "Cerca de 60 minutos",
        "Alemão e inglês",
        "Um espaço com boa acústica e visão livre do palco, onde seja possível fazer silêncio",
        "Toda a música é ao vivo e acústica; as vozes do público fazem parte dela"
      ],
      "songNotes": [
        "Canção tradicional alemã sobre o caçador e o pássaro cantor. Abre e fecha o espetáculo.",
        "Depois da história do papagaio. Todos se fingem de mortos e depois voam contando um, dois, três.",
        "Depois da história pessoal de Erik. Todos cantam o refrão: round and around, higher and higher.",
        "Quando os pássaros saem da caixa: «I am the freedom bird, no one can silence me.»"
      ],
      "creditRoles": [
        "Narração (alemão)",
        "Canções, música e narração (inglês)"
      ],
      "audience": "Crianças e famílias, a partir dos 8 anos. Irmãos mais novos e adultos ficam envolvidos.",
      "bookingHeading": "Leva Freedombird ao teu palco.",
      "bookingText": "Escreve-me com o teu local, as tuas datas e o teu público."
    }
  },
  "fox": {
    "sv": {
      "kind": "Berättande med levande musik",
      "tagline": "Sånger och berättelser från norr",
      "intro": "De finska sagorna om Väinämöinen, som föddes gammal och sjöng världen till liv. Berättade och sjungna till gitarr, med minnen från ett barndomshem på den österbottniska kusten, där berättelserna gick från far till son.",
      "facts": "Eriks del: 50 minuter · engelska",
      "lead": "Min far sa: för att skriva en låt måste du känna till ursprunget till det du sjunger om.",
      "about": [
        "Sedan började han berätta om Väinämöinen, den eviga sångaren. Sagorna följer på varandra: livets frön, sångtävlingen med Joukahainen, Aino, jätten Antero Vipunen, björnstenen och den första kantelen.",
        "Erik tittar också på myterna med dagens ögon. När Aino lovas bort som pris i en sångtävling stannar han upp och berättar hennes sida: hon väljer sjön framför äktenskapet.",
        "Kvällen slutar med det hans far gav vidare: en gitarr, några ackord och ett språk skrivet i blod och ben.",
        "Fox Fire skapades 2024 tillsammans med berättaren Nick Hennessey, på beställning av berättarfestivalen Alden Biesen i Belgien, som en kväll i två delar på 50 minuter."
      ],
      "tourText": "Spelades på berättarfestivalen Alden Biesen i Belgien, 2024.",
      "riderValues": [
        "En berättare, en gitarr",
        "50 minuter (Eriks del)",
        "Engelska",
        "En fri spelyta med publiken nära, och ett rum som kan bli tyst",
        "Förstärkning för röst och gitarr"
      ],
      "songNotes": [
        "Väinämöinen sjunger växter och skog över ett kargt land.",
        "Ainos sång från sjöns botten.",
        "Jätten Antero Vipunens svar på Väinämöinens fråga.",
        "En sång till björnen och Stora björn, om förfäderna.",
        "Kantelens första ton, och en sång om rötter.",
        "Ett återkommande tema om de roller vår egen tid delar ut åt oss."
      ],
      "creditRoles": [
        "Skapad av",
        "Beställd av"
      ],
      "bookingHeading": "Ta med Fox Fire till din scen.",
      "bookingText": "Skriv med din lokal, dina datum och din publik."
    },
    "de": {
      "kind": "Storytelling mit Live-Musik",
      "tagline": "Lieder und Geschichten aus dem Norden",
      "intro": "Die finnischen Erzählungen von Väinämöinen, der alt geboren wurde und die Welt ins Dasein sang. Erzählt und gesungen mit Gitarre, und mit Erinnerungen an ein Elternhaus an der österbottnischen Küste, wo die Geschichten vom Vater an den Sohn weitergegeben wurden.",
      "facts": "Eriks Teil: 50 Minuten · Englisch",
      "lead": "Mein Vater sagte: Um ein Lied zu schreiben, musst du den Ursprung dessen kennen, wovon du singst.",
      "about": [
        "Dann begann er, von Väinämöinen zu erzählen, dem ewigen Sänger. Die Geschichten folgen aufeinander: die Samen des Lebens, der Sängerwettstreit mit Joukahainen, Aino, der Riese Antero Vipunen, der Bärenstein und die erste Kantele.",
        "Erik schaut die Mythen auch mit heutigen Augen an. Wenn Aino als Preis in einem Sängerwettstreit versprochen wird, hält er inne und erzählt ihre Seite: Sie wählt den See statt der Ehe.",
        "Der Abend endet mit dem, was sein Vater weitergegeben hat: eine Gitarre, ein paar Akkorde und eine Sprache, geschrieben in Blut und Knochen.",
        "Fox Fire entstand 2024 mit dem Erzähler Nick Hennessey, im Auftrag des Erzählfestivals Alden Biesen in Belgien, als Abend in zwei Teilen zu je 50 Minuten."
      ],
      "tourText": "Aufgeführt beim Erzählfestival Alden Biesen in Belgien, 2024.",
      "riderValues": [
        "Ein Erzähler, eine Gitarre",
        "50 Minuten (Eriks Teil)",
        "Englisch",
        "Eine freie Spielfläche mit dem Publikum nah dran, und ein Raum, in dem es still werden kann",
        "Verstärkung für Stimme und Gitarre"
      ],
      "songNotes": [
        "Väinämöinen singt Pflanzen und Wald auf ein karges Land.",
        "Ainos Lied vom Grund des Sees.",
        "Die Antwort des Riesen Antero Vipunen auf Väinämöinens Frage.",
        "Ein Lied an den Bären und den Grossen Bären, über die Vorfahren.",
        "Der erste Ton der Kantele und ein Lied über Wurzeln.",
        "Ein wiederkehrendes Thema über die Rollen, die unsere eigene Zeit uns zuteilt."
      ],
      "creditRoles": [
        "Entwickelt von",
        "Im Auftrag von"
      ],
      "bookingHeading": "Hol Fox Fire auf deine Bühne.",
      "bookingText": "Schreib mir mit deinem Veranstaltungsort, deinen Daten und deinem Publikum."
    },
    "fi": {
      "kind": "Tarinankerrontaa ja live-musiikkia",
      "tagline": "Lauluja ja tarinoita pohjoisesta",
      "intro": "Suomalaiset tarinat Väinämöisestä, joka syntyi vanhana ja lauloi maailman olemassaoloon. Kerrottuna ja laulettuna kitaran kanssa, muistoin lapsuudenkodista Pohjanmaan rannikolta, jossa tarinat kulkivat isältä pojalle.",
      "facts": "Erikin osuus: 50 minuuttia · englanti",
      "lead": "Isäni sanoi: laulun kirjoittaakseen täytyy tuntea sen alkuperä, mistä laulaa.",
      "about": [
        "Sitten hän alkoi kertoa Väinämöisestä, ikuisesta laulajasta. Tarinat seuraavat toisiaan: elämän siemenet, laulukilpailu Joukahaisen kanssa, Aino, jättiläinen Antero Vipunen, karhukivi ja ensimmäinen kantele.",
        "Erik katsoo myyttejä myös tämän päivän silmin. Kun Aino luvataan pois laulukilpailun palkkiona, hän pysähtyy ja kertoo hänen puolensa: Aino valitsee järven avioliiton sijaan.",
        "Ilta päättyy siihen, mitä hänen isänsä antoi eteenpäin: kitara, muutama sointu ja kieli, joka on kirjoitettu vereen ja luihin.",
        "Fox Fire syntyi vuonna 2024 yhdessä tarinankertoja Nick Hennesseyn kanssa Alden Biesenin tarinankerrontafestivaalin tilauksesta Belgiassa kahden 50 minuutin osan iltana."
      ],
      "tourText": "Esitetty Alden Biesenin tarinankerrontafestivaalilla Belgiassa vuonna 2024.",
      "riderValues": [
        "Yksi kertoja, yksi kitara",
        "50 minuuttia (Erikin osuus)",
        "Englanti",
        "Selkeä esiintymisalue yleisö lähellä ja tila, jossa voi tulla hiljaiseksi",
        "Vahvistus äänelle ja kitaralle"
      ],
      "songNotes": [
        "Väinämöinen laulaa kasveja ja metsää karulle maalle.",
        "Ainon laulu järven pohjasta.",
        "Jättiläinen Antero Vipusen vastaus Väinämöisen kysymykseen.",
        "Laulu karhulle ja Otavalle, esivanhemmista.",
        "Kantelen ensimmäinen sävel ja laulu juurista.",
        "Toistuva teema rooleista, joita oma aikamme meille jakaa."
      ],
      "creditRoles": [
        "Tekijät",
        "Tilaaja"
      ],
      "bookingHeading": "Tuo Fox Fire lavallesi.",
      "bookingText": "Kirjoita minulle esityspaikkasi, päivämääräsi ja yleisösi kanssa."
    },
    "fr": {
      "kind": "Récit et musique live",
      "tagline": "Chansons et histoires du Nord",
      "intro": "Les récits finlandais de Väinämöinen, né vieux, qui a chanté le monde à l'existence. Racontés et chantés à la guitare, avec des souvenirs de la maison d'enfance sur la côte d'Ostrobotnie, où les histoires passaient de père en fils.",
      "facts": "Partie d'Erik : 50 minutes · en anglais",
      "lead": "Mon père disait : pour écrire une chanson, il faut connaître ses origines, d'où l'on chante.",
      "about": [
        "Puis il se mettait à raconter Väinämöinen, le chanteur éternel. Les récits s'enchaînent : les semences de la vie, le concours de chant avec Joukahainen, Aino, le géant Antero Vipunen, la pierre de l'ours et le premier kantele.",
        "Erik regarde aussi les mythes avec les yeux d'aujourd'hui. Quand Aino est promise comme prix d'un concours de chant, il s'arrête et raconte son point de vue : Aino choisit le lac plutôt que le mariage.",
        "La soirée se termine sur ce que son père lui a transmis : une guitare, quelques accords et une langue écrite dans le sang et les os.",
        "Fox Fire est né en 2024 avec le conteur Nick Hennessey, sur commande du festival de contes Alden Biesen en Belgique, pour une soirée en deux parties de 50 minutes."
      ],
      "tourText": "Joué au festival de contes Alden Biesen en Belgique en 2024.",
      "riderValues": [
        "Un conteur, une guitare",
        "50 minutes (la partie d'Erik)",
        "Anglais",
        "Un espace de jeu dégagé avec le public proche, et un lieu où le silence est possible",
        "Amplification pour la voix et la guitare"
      ],
      "songNotes": [
        "Väinämöinen chante les plantes et la forêt sur une terre aride.",
        "Le chant d'Aino depuis le fond du lac.",
        "La réponse du géant Antero Vipunen à la question de Väinämöinen.",
        "Chanson pour l'ours et la Grande Ourse, sur les ancêtres.",
        "La première note du kantele et un chant sur les racines.",
        "Un thème récurrent : les rôles que notre époque nous assigne."
      ],
      "creditRoles": [
        "Créateurs",
        "Commande de"
      ],
      "bookingHeading": "Accueille Fox Fire sur ta scène.",
      "bookingText": "Écris-moi avec ton lieu, tes dates et ton public."
    },
    "it": {
      "kind": "Narrazione e musica dal vivo",
      "tagline": "Canzoni e storie dal Nord",
      "intro": "I racconti finlandesi di Väinämöinen, nato vecchio, che col canto fece esistere il mondo. Raccontati e cantati con la chitarra, con ricordi della casa d'infanzia sulla costa dell'Ostrobotnia, dove le storie passavano di padre in figlio.",
      "facts": "La parte di Erik: 50 minuti · in inglese",
      "lead": "Mio padre diceva: per scrivere una canzone devi conoscere le tue origini, da dove canti.",
      "about": [
        "Poi cominciava a raccontare di Väinämöinen, il cantore eterno. I racconti si susseguono: i semi della vita, la gara di canto con Joukahainen, Aino, il gigante Antero Vipunen, la pietra dell'orso e il primo kantele.",
        "Erik guarda i miti anche con gli occhi di oggi. Quando Aino viene promessa come premio di una gara di canto, si ferma e racconta il suo punto di vista: Aino sceglie il lago invece del matrimonio.",
        "La serata finisce con ciò che suo padre gli ha trasmesso: una chitarra, qualche accordo e una lingua scritta nel sangue e nelle ossa.",
        "Fox Fire è nato nel 2024 insieme al narratore Nick Hennessey, su commissione del festival di narrazione Alden Biesen in Belgio, per una serata in due parti da 50 minuti."
      ],
      "tourText": "In scena al festival di narrazione Alden Biesen in Belgio nel 2024.",
      "riderValues": [
        "Un narratore, una chitarra",
        "50 minuti (la parte di Erik)",
        "Inglese",
        "Uno spazio scenico libero con il pubblico vicino e un luogo dove si possa fare silenzio",
        "Amplificazione per la voce e la chitarra"
      ],
      "songNotes": [
        "Väinämöinen canta le piante e la foresta su una terra brulla.",
        "Il canto di Aino dal fondo del lago.",
        "La risposta del gigante Antero Vipunen alla domanda di Väinämöinen.",
        "Canzone per l'orso e per il Grande Carro, sugli antenati.",
        "La prima nota del kantele e un canto sulle radici.",
        "Un tema ricorrente: i ruoli che la nostra epoca ci assegna."
      ],
      "creditRoles": [
        "Ideatori",
        "Commissionato da"
      ],
      "bookingHeading": "Porta Fox Fire sul tuo palco.",
      "bookingText": "Scrivimi con il tuo luogo, le tue date e il tuo pubblico."
    },
    "es": {
      "kind": "Narración y música en directo",
      "tagline": "Canciones e historias del Norte",
      "intro": "Los relatos finlandeses de Väinämöinen, nacido viejo, que con su canto hizo existir el mundo. Contados y cantados con guitarra, con recuerdos de la casa de la infancia en la costa de Ostrobotnia, donde las historias pasaban de padre a hijo.",
      "facts": "La parte de Erik: 50 minutos · en inglés",
      "lead": "Mi padre decía: para escribir una canción hay que conocer sus orígenes, desde dónde se canta.",
      "about": [
        "Luego empezaba a contar de Väinämöinen, el cantor eterno. Los relatos se suceden: las semillas de la vida, el concurso de canto con Joukahainen, Aino, el gigante Antero Vipunen, la piedra del oso y el primer kantele.",
        "Erik mira también los mitos con los ojos de hoy. Cuando Aino es prometida como premio de un concurso de canto, se detiene y cuenta su punto de vista: Aino elige el lago en lugar del matrimonio.",
        "La velada termina con lo que su padre le transmitió: una guitarra, unos pocos acordes y una lengua escrita en la sangre y en los huesos.",
        "Fox Fire nació en 2024 junto al narrador Nick Hennessey, por encargo del festival de narración Alden Biesen en Bélgica, para una velada en dos partes de 50 minutos."
      ],
      "tourText": "Representado en el festival de narración Alden Biesen en Bélgica en 2024.",
      "riderValues": [
        "Un narrador, una guitarra",
        "50 minutos (la parte de Erik)",
        "Inglés",
        "Un espacio de actuación despejado con el público cerca, y un lugar donde se pueda guardar silencio",
        "Amplificación para la voz y la guitarra"
      ],
      "songNotes": [
        "Väinämöinen canta las plantas y el bosque sobre una tierra yerma.",
        "El canto de Aino desde el fondo del lago.",
        "La respuesta del gigante Antero Vipunen a la pregunta de Väinämöinen.",
        "Canción para el oso y la Osa Mayor, sobre los antepasados.",
        "La primera nota del kantele y un canto sobre las raíces.",
        "Un tema recurrente: los papeles que nuestra época nos asigna."
      ],
      "creditRoles": [
        "Creadores",
        "Encargo de"
      ],
      "bookingHeading": "Lleva Fox Fire a tu escenario.",
      "bookingText": "Escríbeme con tu recinto, tus fechas y tu público."
    },
    "pt": {
      "kind": "Narração e música ao vivo",
      "tagline": "Canções e histórias do Norte",
      "intro": "As narrativas finlandesas de Väinämöinen, nascido velho, que com o canto fez o mundo existir. Contadas e cantadas com guitarra, com memórias da casa de infância na costa da Ostrobótnia, onde as histórias passavam de pai para filho.",
      "facts": "A parte de Erik: 50 minutos · em inglês",
      "lead": "O meu pai dizia: para escrever uma canção é preciso conhecer a sua origem, de onde se canta.",
      "about": [
        "Depois começava a contar de Väinämöinen, o cantor eterno. As narrativas sucedem-se: as sementes da vida, o concurso de canto com Joukahainen, Aino, o gigante Antero Vipunen, a pedra do urso e o primeiro kantele.",
        "Erik olha também para os mitos com os olhos de hoje. Quando Aino é prometida como prémio de um concurso de canto, ele pára e conta o ponto de vista dela: Aino escolhe o lago em vez do casamento.",
        "A noite termina com aquilo que o pai lhe transmitiu: uma guitarra, alguns acordes e uma língua escrita no sangue e nos ossos.",
        "Fox Fire nasceu em 2024 com o contador Nick Hennessey, por encomenda do festival de narração Alden Biesen, na Bélgica, para uma noite em duas partes de 50 minutos."
      ],
      "tourText": "Apresentado no festival de narração Alden Biesen, na Bélgica, em 2024.",
      "riderValues": [
        "Um narrador, uma guitarra",
        "50 minutos (a parte de Erik)",
        "Inglês",
        "Um espaço de atuação livre com o público perto, e um local onde seja possível fazer silêncio",
        "Amplificação para a voz e a guitarra"
      ],
      "songNotes": [
        "Väinämöinen canta as plantas e a floresta numa terra árida.",
        "O canto de Aino do fundo do lago.",
        "A resposta do gigante Antero Vipunen à pergunta de Väinämöinen.",
        "Canção para o urso e a Ursa Maior, sobre os antepassados.",
        "A primeira nota do kantele e um canto sobre as raízes.",
        "Um tema recorrente: os papéis que a nossa época nos atribui."
      ],
      "creditRoles": [
        "Criadores",
        "Encomenda de"
      ],
      "bookingHeading": "Leva Fox Fire ao teu palco.",
      "bookingText": "Escreve-me com o teu local, as tuas datas e o teu público."
    }
  },
  "myths": {
    "sv": {
      "kind": "En berättarkonsert av Erik Sjøholm",
      "tagline": "Nordisk mytologi, berättad och sjungen",
      "intro": "En person, en gitarr och sju sånger. De nordiska myterna om ödet, världsträdet och Odens runor, vävda samman med Eriks egen historia.",
      "facts": "Solo · Cirka 50 minuter · svenska eller engelska",
      "lead": "De tre nornorna, ödets systrar, är de mäktigaste berättare som någonsin funnits: de bestämmer när en människa föds och en annan dör.",
      "about": [
        "Urd, Verdandi och Skuld skriver varje människas öde. Erik berättar hur världen skapas av eld och is, hur Oden, Vili och Ve reser världsträdet Yggdrasil och blåser liv i två stycken drivved, och hur Oden hänger nio nätter i trädet för att lära sig runorna.",
        "Hans eget liv är invävt: första gången han försökte skriva en låt, tre dagar framför ett tomt papper, och frågan om hur man lever när man vet att tiden tar slut.",
        "Publiken är en del av det. Erik frågar efter namn och var folk bor, och alla får föreställa sig sitt eget namn skrivet i ödets bok. Sångerna kommer mitt i berättandet, där orden inte räcker till."
      ],
      "tourText": "Hade premiär på berättarfestivalen Alden Biesen i Belgien, 2024.",
      "riderValues": [
        "Solo: berättande och sång, en person på scen",
        "Cirka 50 minuter",
        "Svenska eller engelska",
        "En fri golvyta eller scen, med publiken sittande nära",
        "Bra ljud för röst och gitarr"
      ],
      "songNotes": [
        "Öppningssången: en tyst gammal man vid lägerelden, och en bok som aldrig tar slut.",
        "Ett barn som är säkert på att världens axel står i den egna byn.",
        "Eriks första låt, skriven vid fönstret en snöig kväll.",
        "Om murarna vi bygger omkring oss, och längtan att se och bli sedd.",
        "Om att tiden rinner ut, och hur man lever ett liv.",
        "Avslutningssången: varje liv har en början, en mitt och ett slut.",
        "Om rået, en varelse ur folktron som vakar över en plats."
      ],
      "creditRoles": [
        "Berättelser, sånger och framförande"
      ],
      "bookingHeading": "Ta med Myths Unplugged till din scen.",
      "bookingText": "Skriv med din lokal, dina datum och din publik."
    },
    "de": {
      "kind": "Ein Erzählkonzert von Erik Sjøholm",
      "tagline": "Nordische Mythologie, erzählt und gesungen",
      "intro": "Eine Person, eine Gitarre und sieben Lieder. Die nordischen Mythen von Schicksal, Weltenbaum und Odins Runen, verwoben mit Eriks eigener Geschichte.",
      "facts": "Solo · Etwa 50 Minuten · Schwedisch oder Englisch",
      "lead": "Die drei Nornen, die Schicksalsschwestern, sind die mächtigsten Geschichtenerzählerinnen, die es je gab: Sie bestimmen, wann ein Mensch geboren wird und ein anderer stirbt.",
      "about": [
        "Urd, Verdandi und Skuld schreiben das Schicksal jedes Menschen. Erik erzählt, wie die Welt aus Feuer und Eis entsteht, wie Odin, Vili und Ve den Weltenbaum Yggdrasil aufrichten und zwei Stücken Treibholz Leben einhauchen, und wie Odin neun Nächte im Baum hängt, um die Runen zu lernen.",
        "Sein eigenes Leben ist hineingewoben: das erste Mal, als er versuchte, ein Lied zu schreiben, drei Tage vor einem leeren Blatt, und die Frage, wie man lebt, wenn man weiss, dass die Zeit abläuft.",
        "Das Publikum ist Teil davon. Erik fragt nach Namen und Wohnorten, und alle dürfen sich ihren eigenen Namen im Buch des Schicksals vorstellen. Die Lieder kommen mitten im Erzählen, dort, wo Worte nicht mehr reichen."
      ],
      "tourText": "Erstmals aufgeführt beim Erzählfestival Alden Biesen in Belgien, 2024.",
      "riderValues": [
        "Solo: Erzählen und Gesang, eine Person auf der Bühne",
        "Etwa 50 Minuten",
        "Schwedisch oder Englisch",
        "Eine freie Fläche oder Bühne, mit dem Publikum nah dabei",
        "Guter Klang für Stimme und Gitarre"
      ],
      "songNotes": [
        "Das Eröffnungslied: ein schweigsamer alter Mann am Lagerfeuer und ein Buch, das nie endet.",
        "Ein Kind, das sicher ist, dass die Achse der Welt im eigenen Dorf steht.",
        "Eriks erstes Lied, geschrieben am Fenster an einem verschneiten Abend.",
        "Über die Mauern, die wir um uns bauen, und die Sehnsucht, zu sehen und gesehen zu werden.",
        "Über die ablaufende Zeit und darüber, wie man ein Leben lebt.",
        "Das Schlusslied: Jedes Leben hat einen Anfang, eine Mitte und ein Ende.",
        "Über den Rå, ein Wesen aus dem Volksglauben, das über einen Ort wacht."
      ],
      "creditRoles": [
        "Geschichten, Lieder und Auftritt"
      ],
      "bookingHeading": "Hol Myths Unplugged auf deine Bühne.",
      "bookingText": "Schreib mir mit deinem Veranstaltungsort, deinen Daten und deinem Publikum."
    },
    "fi": {
      "kind": "Erik Sjøholmin tarinankerrontakonsertti",
      "tagline": "Pohjoismainen mytologia, kerrottuna ja laulettuna",
      "intro": "Yksi ihminen, yksi kitara ja seitsemän laulua. Pohjoismaiset myytit kohtalosta, maailmanpuusta ja Odinin riimuista, kudottuina yhteen Erikin oman tarinan kanssa.",
      "facts": "Solo · Noin 50 minuuttia · ruotsi tai englanti",
      "lead": "Kolme nornaa, kohtalon sisarta, ovat voimakkaimmat tarinankertojat, mitä on koskaan ollut: he päättävät, milloin yksi ihminen syntyy ja toinen kuolee.",
      "about": [
        "Urd, Verdandi ja Skuld kirjoittavat jokaisen ihmisen kohtalon. Erik kertoo, miten maailma syntyy tulesta ja jäästä, miten Odin, Vili ja Ve pystyttävät maailmanpuun Yggdrasilin ja puhaltavat elämän kahteen ajopuun kappaleeseen, ja miten Odin roikkuu yhdeksän yötä puussa oppiakseen riimut.",
        "Hänen oma elämänsä on kudottu mukaan: ensimmäinen kerta, kun hän yritti kirjoittaa laulun, kolme päivää tyhjän paperin edessä, ja kysymys siitä, miten elää, kun tietää ajan loppuvan.",
        "Yleisö on osa tätä. Erik kysyy nimiä ja asuinpaikkoja, ja jokainen saa kuvitella oman nimensä kirjoitettuna Kohtalon kirjaan. Laulut tulevat kerronnan keskelle, siihen kohtaan, jossa sanat eivät enää riitä."
      ],
      "tourText": "Esitettiin ensimmäisen kerran Alden Biesenin tarinankerrontafestivaalilla Belgiassa vuonna 2024.",
      "riderValues": [
        "Solo: tarinankerrontaa ja laulua, yksi ihminen lavalla",
        "Noin 50 minuuttia",
        "Ruotsi tai englanti",
        "Vapaa lattia- tai lava-alue, yleisö istumassa lähellä",
        "Hyvä ääni laululle ja kitaralle"
      ],
      "songNotes": [
        "Avauslaulu: hiljainen vanha mies nuotiolla ja kirja, joka ei lopu koskaan.",
        "Lapsi, joka on varma, että maailman akseli on hänen omassa kylässään.",
        "Erikin ensimmäinen laulu, kirjoitettu ikkunan ääressä lumisena iltana.",
        "Muureista, joita rakennamme ympärillemme, ja kaipuusta nähdä ja tulla nähdyksi.",
        "Ajan loppumisesta ja siitä, miten elää elämä.",
        "Päätöslaulu: jokaisella elämällä on alku, keskikohta ja loppu.",
        "Haltijasta, kansanuskon olennosta, joka vartioi paikkaa."
      ],
      "creditRoles": [
        "Tarinat, laulut ja esitys"
      ],
      "bookingHeading": "Tuo Myths Unplugged lavallesi.",
      "bookingText": "Kirjoita minulle esityspaikkasi, päivämääräsi ja yleisösi kanssa."
    },
    "fr": {
      "kind": "Un concert-récit d'Erik Sjøholm",
      "tagline": "La mythologie nordique, racontée et chantée",
      "intro": "Une personne, une guitare et sept chansons. Les mythes nordiques sur le destin, l'arbre du monde et les runes d'Odin, tissés avec l'histoire personnelle d'Erik.",
      "facts": "Solo · Environ 50 minutes · en suédois ou en anglais",
      "lead": "Les trois Nornes, sœurs du destin, sont les plus puissantes conteuses qui aient jamais existé : elles décident quand une personne naît et quand une autre meurt.",
      "about": [
        "Urd, Verdandi et Skuld écrivent le destin de chaque être humain. Erik raconte comment le monde naît du feu et de la glace, comment Odin, Vili et Vé dressent l'arbre du monde Yggdrasil et soufflent la vie dans deux morceaux de bois flotté, et comment Odin reste pendu neuf nuits à l'arbre pour apprendre les runes.",
        "Sa propre vie s'y mêle : la première fois qu'il a essayé d'écrire une chanson, trois jours devant une feuille blanche, et la question de savoir comment vivre quand on sait que le temps s'écoule.",
        "Le public fait partie du récit. Erik demande des noms et des lieux de vie, et chacun peut imaginer son propre nom écrit dans le Livre du destin. Les chansons surgissent au milieu du récit, là où les mots ne suffisent plus."
      ],
      "tourText": "Créé au festival de contes Alden Biesen en Belgique en 2024.",
      "riderValues": [
        "Solo : récit et chant, une seule personne sur scène",
        "Environ 50 minutes",
        "Suédois ou anglais",
        "Un espace dégagé au sol ou sur scène, avec le public assis tout près",
        "Un bon son pour la voix et la guitare"
      ],
      "songNotes": [
        "Chanson d'ouverture : le vieil homme silencieux près du feu et le livre qui ne finit jamais.",
        "L'enfant persuadé que l'axe du monde passe par son village.",
        "La première chanson d'Erik, écrite près d'une fenêtre un soir de neige.",
        "Sur les murs que nous bâtissons autour de nous et le désir de voir et d'être vu.",
        "Sur le temps qui s'écoule et sur la façon de vivre sa vie.",
        "Chanson de clôture : chaque vie a un début, un milieu et une fin.",
        "Sur le tomte, l'être du folklore qui veille sur un lieu."
      ],
      "creditRoles": [
        "Récits, chansons et interprétation"
      ],
      "bookingHeading": "Accueille Myths Unplugged sur ta scène.",
      "bookingText": "Écris-moi avec ton lieu, tes dates et ton public."
    },
    "it": {
      "kind": "Un concerto-racconto di Erik Sjøholm",
      "tagline": "La mitologia norrena, raccontata e cantata",
      "intro": "Una persona, una chitarra e sette canzoni. I miti norreni sul destino, l'albero del mondo e le rune di Odino, intrecciati con la storia personale di Erik.",
      "facts": "Solo · Circa 50 minuti · in svedese o in inglese",
      "lead": "Le tre Norne, sorelle del destino, sono le più potenti narratrici che siano mai esistite: decidono quando una persona nasce e quando un'altra muore.",
      "about": [
        "Urd, Verdandi e Skuld scrivono il destino di ogni essere umano. Erik racconta come il mondo nasce dal fuoco e dal ghiaccio, come Odino, Vili e Ve innalzano l'albero del mondo Yggdrasil e soffiano la vita in due pezzi di legno portati dal mare, e come Odino resta appeso nove notti all'albero per imparare le rune.",
        "Vi è intrecciata la sua stessa vita: la prima volta che provò a scrivere una canzone, tre giorni davanti a un foglio bianco, e la domanda su come vivere sapendo che il tempo scorre.",
        "Il pubblico è parte del racconto. Erik chiede nomi e luoghi in cui si vive, e ognuno può immaginare il proprio nome scritto nel Libro del Destino. Le canzoni arrivano nel mezzo del racconto, dove le parole non bastano più."
      ],
      "tourText": "Presentato per la prima volta al festival di narrazione Alden Biesen in Belgio nel 2024.",
      "riderValues": [
        "Solo: narrazione e canto, una sola persona sul palco",
        "Circa 50 minuti",
        "Svedese o inglese",
        "Uno spazio libero a terra o sul palco, con il pubblico seduto vicino",
        "Buon suono per la voce e la chitarra"
      ],
      "songNotes": [
        "Canzone d'apertura: il vecchio silenzioso accanto al fuoco e il libro che non finisce mai.",
        "Il bambino convinto che l'asse del mondo passi per il suo villaggio.",
        "La prima canzone di Erik, scritta accanto a una finestra in una sera di neve.",
        "Sui muri che costruiamo intorno a noi e sul desiderio di vedere ed essere visti.",
        "Sul tempo che scorre e su come vivere la propria vita.",
        "Canzone finale: ogni vita ha un inizio, un mezzo e una fine.",
        "Sul tomte, l'essere del folklore che veglia su un luogo."
      ],
      "creditRoles": [
        "Storie, canzoni e interpretazione"
      ],
      "bookingHeading": "Porta Myths Unplugged sul tuo palco.",
      "bookingText": "Scrivimi con il tuo luogo, le tue date e il tuo pubblico."
    },
    "es": {
      "kind": "Un concierto-relato de Erik Sjøholm",
      "tagline": "La mitología nórdica, contada y cantada",
      "intro": "Una persona, una guitarra y siete canciones. Los mitos nórdicos sobre el destino, el árbol del mundo y las runas de Odín, entretejidos con la historia personal de Erik.",
      "facts": "Solo · Unos 50 minutos · en sueco o en inglés",
      "lead": "Las tres nornas, hermanas del destino, son las narradoras más poderosas que han existido: deciden cuándo nace una persona y cuándo muere otra.",
      "about": [
        "Urd, Verdandi y Skuld escriben el destino de cada ser humano. Erik cuenta cómo el mundo nace del fuego y del hielo, cómo Odín, Vili y Vé levantan el árbol del mundo Yggdrasil y soplan vida en dos trozos de madera arrastrada por el mar, y cómo Odín cuelga nueve noches del árbol para aprender las runas.",
        "Su propia vida está entretejida: la primera vez que intentó escribir una canción, tres días ante un papel en blanco, y la pregunta de cómo vivir sabiendo que el tiempo se acaba.",
        "El público forma parte de esto. Erik pregunta nombres y lugares donde viven, y cada uno puede imaginar su propio nombre escrito en el Libro del Destino. Las canciones llegan en medio del relato, donde las palabras ya no bastan."
      ],
      "tourText": "Estrenado en el festival de narración Alden Biesen en Bélgica en 2024.",
      "riderValues": [
        "Solo: narración y canto, una sola persona en escena",
        "Unos 50 minutos",
        "Sueco o inglés",
        "Un espacio libre en el suelo o en el escenario, con el público sentado cerca",
        "Buen sonido para la voz y la guitarra"
      ],
      "songNotes": [
        "Canción de apertura: el anciano silencioso junto al fuego y el libro que nunca termina.",
        "El niño convencido de que el eje del mundo pasa por su pueblo.",
        "La primera canción de Erik, escrita junto a una ventana en una noche de nieve.",
        "Sobre los muros que construimos a nuestro alrededor y el anhelo de ver y ser visto.",
        "Sobre el tiempo que se acaba y cómo vivir la vida.",
        "Canción final: toda vida tiene un principio, un medio y un final.",
        "Sobre el tomte, el ser del folclore que cuida un lugar."
      ],
      "creditRoles": [
        "Historias, canciones e interpretación"
      ],
      "bookingHeading": "Lleva Myths Unplugged a tu escenario.",
      "bookingText": "Escríbeme con tu recinto, tus fechas y tu público."
    },
    "pt": {
      "kind": "Um concerto-narrativa de Erik Sjøholm",
      "tagline": "A mitologia nórdica, contada e cantada",
      "intro": "Uma pessoa, uma guitarra e sete canções. Os mitos nórdicos sobre o destino, a árvore do mundo e as runas de Odin, entrelaçados com a história pessoal de Erik.",
      "facts": "Solo · Cerca de 50 minutos · em sueco ou em inglês",
      "lead": "As três Nornas, irmãs do destino, são as mais poderosas contadoras de histórias que alguma vez existiram: decidem quando uma pessoa nasce e quando outra morre.",
      "about": [
        "Urd, Verdandi e Skuld escrevem o destino de cada ser humano. Erik conta como o mundo nasce do fogo e do gelo, como Odin, Vili e Vé erguem a árvore do mundo Yggdrasil e sopram vida em dois pedaços de madeira trazida pelo mar, e como Odin fica pendurado nove noites na árvore para aprender as runas.",
        "A sua própria vida está entrelaçada: a primeira vez que tentou escrever uma canção, três dias diante de uma folha em branco, e a pergunta de como viver sabendo que o tempo se esgota.",
        "O público faz parte disto. Erik pergunta nomes e lugares onde vivem, e cada um pode imaginar o seu próprio nome escrito no Livro do Destino. As canções chegam a meio da narrativa, onde as palavras já não chegam."
      ],
      "tourText": "Estreado no festival de narração Alden Biesen, na Bélgica, em 2024.",
      "riderValues": [
        "Solo: narração e canto, uma só pessoa em palco",
        "Cerca de 50 minutos",
        "Sueco ou inglês",
        "Um espaço livre no chão ou no palco, com o público sentado perto",
        "Bom som para a voz e a guitarra"
      ],
      "songNotes": [
        "Canção de abertura: o velho silencioso junto à fogueira e o livro que nunca acaba.",
        "A criança convencida de que o eixo do mundo passa pela sua aldeia.",
        "A primeira canção de Erik, escrita junto a uma janela numa noite de neve.",
        "Sobre os muros que construímos à nossa volta e o desejo de ver e ser visto.",
        "Sobre o tempo que se esgota e como viver a vida.",
        "Canção final: toda a vida tem um princípio, um meio e um fim.",
        "Sobre o tomte, o ser do folclore que guarda um lugar."
      ],
      "creditRoles": [
        "Histórias, canções e interpretação"
      ],
      "bookingHeading": "Leva Myths Unplugged ao teu palco.",
      "bookingText": "Escreve-me com o teu local, as tuas datas e o teu público."
    }
  },
  "whistler": {
    "sv": {
      "kind": "Berättande med levande musik",
      "tagline": "Berättelsen om Josef, utan religionen",
      "intro": "Raphael Rodan berättar Gamla testamentets historia om Josef mot bakgrund av sin egen erfarenhet av att bli avvisad av sin far. Musiken skrivs och framförs live av Erik.",
      "facts": "Duo · 60 minuter · engelska",
      "lead": "”Jag kunde inte låta bli att se hur de här berättelserna upprepar sig, gamla berättelser förklädda i nya kostymer.”",
      "about": [
        "”…precis som kunskapens förbjudna frukt från Edens lustgård som sitter mitt i din iPhone.” Hur upprörande de här sagorna än låter för moderna öron: finns det dold visdom att hitta i dem?",
        "Raphael Rodan rör sig mellan salt humor och stunder av stort djup och använder den gamla sagan för att tänka högt tillsammans med publiken om sådant som är lika angeläget i dag som för tusentals år sedan. Erik Sjøholm sjunger och spelar vid hans sida."
      ],
      "riderValues": [
        "Två artister: en berättare och en musiker",
        "60 minuter",
        "Engelska"
      ],
      "creditRoles": [
        "Berättande och manus",
        "Musik skriven och framförd av",
        "Regi"
      ],
      "bookingHeading": "Ta med The Whistler of Dreams till din scen.",
      "bookingText": "Skriv med din lokal, dina datum och din publik."
    },
    "de": {
      "kind": "Storytelling mit Live-Musik",
      "tagline": "Die Geschichte von Josef, ohne die Religion",
      "intro": "Raphael Rodan erzählt die alttestamentliche Geschichte von Josef vor dem Hintergrund seiner eigenen Erfahrung, vom Vater zurückgewiesen zu werden. Die Musik schreibt und spielt Erik live.",
      "facts": "Duo · 60 Minuten · Englisch",
      "lead": "„Ich konnte nicht anders, als zu sehen, wie sich diese Geschichten wiederholen, alte Geschichten in neuen Kostümen.“",
      "about": [
        "„… genau wie die verbotene Frucht der Erkenntnis aus dem Garten Eden, die mitten in deinem iPhone sitzt.“ So ungeheuerlich diese Geschichten in modernen Ohren klingen mögen: Steckt verborgene Weisheit in ihnen?",
        "Zwischen salzigem Humor und Momenten grosser Tiefe nutzt Raphael Rodan die alte Geschichte, um gemeinsam mit dem Publikum laut über Dinge nachzudenken, die heute so aktuell sind wie vor Tausenden von Jahren. Erik Sjøholm singt und spielt dazu."
      ],
      "riderValues": [
        "Zwei Künstler: ein Erzähler und ein Musiker",
        "60 Minuten",
        "Englisch"
      ],
      "creditRoles": [
        "Erzählung und Skript",
        "Musik geschrieben und gespielt von",
        "Regie"
      ],
      "bookingHeading": "Hol The Whistler of Dreams auf deine Bühne.",
      "bookingText": "Schreib mir mit deinem Veranstaltungsort, deinen Daten und deinem Publikum."
    },
    "fi": {
      "kind": "Tarinankerrontaa ja live-musiikkia",
      "tagline": "Joosefin tarina ilman uskontoa",
      "intro": "Raphael Rodan kertoo Vanhan testamentin tarinan Joosefista suhteessa omaan kokemukseensa isän hylkäämäksi joutumisesta. Musiikin kirjoittaa ja esittää livenä Erik.",
      "facts": "Duo · 60 minuuttia · englanti",
      "lead": "”En voinut olla näkemättä, kuinka nämä tarinat toistavat itseään, vanhat tarinat uusiin pukuihin naamioituina.”",
      "about": [
        "”…aivan kuten Eedenin puutarhan kielletty tiedon hedelmä, joka istuu keskellä iPhoneasi.” Niin törkeiltä kuin nämä tarinat nykykorvissa kuulostavatkin, onko niissä piilevää viisautta?",
        "Suolaisen huumorin ja suuren syvyyden hetkien välillä Raphael Rodan käyttää vanhaa tarinaa ajatellakseen yleisön kanssa ääneen asioista, jotka ovat yhtä ajankohtaisia tänään kuin tuhansia vuosia sitten. Erik Sjøholm laulaa ja soittaa mukana."
      ],
      "riderValues": [
        "Kaksi esiintyjää: kertoja ja muusikko",
        "60 minuuttia",
        "Englanti"
      ],
      "creditRoles": [
        "Kerronta ja käsikirjoitus",
        "Musiikin kirjoittanut ja esittänyt",
        "Ohjaus"
      ],
      "bookingHeading": "Tuo The Whistler of Dreams lavallesi.",
      "bookingText": "Kirjoita minulle esityspaikkasi, päivämääräsi ja yleisösi kanssa."
    },
    "fr": {
      "kind": "Récit et musique live",
      "tagline": "L'histoire de Joseph, sans la religion",
      "intro": "Raphael Rodan raconte l'histoire de Joseph dans l'Ancien Testament en lien avec sa propre expérience de l'abandon par un père. La musique est écrite et jouée en live par Erik.",
      "facts": "Duo · 60 minutes · en anglais",
      "lead": "« Je ne pouvais m'empêcher de voir comment ces histoires se répètent, les vieux récits déguisés en habits neufs. »",
      "about": [
        "« …comme le fruit défendu de la connaissance du jardin d'Éden, posé au milieu de ton iPhone. » Aussi scandaleux que ces histoires paraissent à nos oreilles modernes, cachent-elles une sagesse ?",
        "Entre humour piquant et moments de grande profondeur, Raphael Rodan se sert du vieux récit pour réfléchir à voix haute avec le public à des choses aussi actuelles aujourd'hui qu'il y a des milliers d'années. Erik Sjøholm chante et joue avec lui."
      ],
      "riderValues": [
        "Deux interprètes : un conteur et un musicien",
        "60 minutes",
        "Anglais"
      ],
      "creditRoles": [
        "Récit et texte",
        "Musique écrite et jouée par",
        "Mise en scène"
      ],
      "bookingHeading": "Accueille The Whistler of Dreams sur ta scène.",
      "bookingText": "Écris-moi avec ton lieu, tes dates et ton public."
    },
    "it": {
      "kind": "Narrazione e musica dal vivo",
      "tagline": "La storia di Giuseppe, senza religione",
      "intro": "Raphael Rodan racconta la storia di Giuseppe dell'Antico Testamento in rapporto alla propria esperienza di abbandono da parte del padre. La musica è scritta e suonata dal vivo da Erik.",
      "facts": "Duo · 60 minuti · in inglese",
      "lead": "«Non potevo fare a meno di vedere come queste storie si ripetono, vecchi racconti travestiti con abiti nuovi.»",
      "about": [
        "«…proprio come il frutto proibito della conoscenza del giardino dell'Eden, seduto in mezzo al tuo iPhone.» Per quanto scandalose suonino queste storie alle orecchie moderne, nascondono una saggezza?",
        "Tra umorismo pungente e momenti di grande profondità, Raphael Rodan usa la vecchia storia per riflettere ad alta voce con il pubblico su cose attuali oggi quanto migliaia di anni fa. Erik Sjøholm canta e suona insieme a lui."
      ],
      "riderValues": [
        "Due interpreti: un narratore e un musicista",
        "60 minuti",
        "Inglese"
      ],
      "creditRoles": [
        "Narrazione e testo",
        "Musica scritta e suonata da",
        "Regia"
      ],
      "bookingHeading": "Porta The Whistler of Dreams sul tuo palco.",
      "bookingText": "Scrivimi con il tuo luogo, le tue date e il tuo pubblico."
    },
    "es": {
      "kind": "Narración y música en directo",
      "tagline": "La historia de José, sin religión",
      "intro": "Raphael Rodan cuenta la historia de José del Antiguo Testamento en relación con su propia experiencia de abandono por parte de su padre. La música la escribe e interpreta en directo Erik.",
      "facts": "Dúo · 60 minutos · en inglés",
      "lead": "«No podía evitar ver cómo estas historias se repiten, relatos viejos disfrazados con ropa nueva.»",
      "about": [
        "«…igual que el fruto prohibido del conocimiento del jardín del Edén, sentado en medio de tu iPhone.» Por escandalosas que suenen estas historias a oídos modernos, ¿esconden alguna sabiduría?",
        "Entre humor mordaz y momentos de gran hondura, Raphael Rodan usa el viejo relato para pensar en voz alta con el público sobre cosas tan actuales hoy como hace miles de años. Erik Sjøholm canta y toca con él."
      ],
      "riderValues": [
        "Dos intérpretes: un narrador y un músico",
        "60 minutos",
        "Inglés"
      ],
      "creditRoles": [
        "Narración y texto",
        "Música escrita e interpretada por",
        "Dirección"
      ],
      "bookingHeading": "Lleva The Whistler of Dreams a tu escenario.",
      "bookingText": "Escríbeme con tu recinto, tus fechas y tu público."
    },
    "pt": {
      "kind": "Narração e música ao vivo",
      "tagline": "A história de José, sem religião",
      "intro": "Raphael Rodan conta a história de José do Antigo Testamento em relação com a sua própria experiência de abandono pelo pai. A música é escrita e tocada ao vivo por Erik.",
      "facts": "Duo · 60 minutos · em inglês",
      "lead": "«Não conseguia deixar de ver como estas histórias se repetem, velhas narrativas disfarçadas com roupas novas.»",
      "about": [
        "«…tal como o fruto proibido do conhecimento do jardim do Éden, sentado no meio do teu iPhone.» Por mais escandalosas que estas histórias soem aos ouvidos modernos, será que escondem alguma sabedoria?",
        "Entre humor cortante e momentos de grande profundidade, Raphael Rodan usa a velha história para pensar em voz alta com o público sobre coisas tão atuais hoje como há milhares de anos. Erik Sjøholm canta e toca com ele."
      ],
      "riderValues": [
        "Dois intérpretes: um narrador e um músico",
        "60 minutos",
        "Inglês"
      ],
      "creditRoles": [
        "Narração e texto",
        "Música escrita e interpretada por",
        "Encenação"
      ],
      "bookingHeading": "Leva The Whistler of Dreams ao teu palco.",
      "bookingText": "Escreve-me com o teu local, as tuas datas e o teu público."
    }
  },
  "onlyyou": {
    "sv": {
      "kind": "En berättarföreställning med levande musik",
      "intro": "En musikalisk berättarföreställning, baserad på en sann historia, av berättaren Pleun van Vliet och musikern Erik Sjøholm.",
      "facts": "Duo · 45 minuter · nederländska eller engelska",
      "lead": "”Man behöver bara en sak i livet, något utanför sig själv, något som ännu inte finns. En idé man vill utforska och sedan: färdig.”",
      "about": [
        "Två gestalter är desperat på jakt efter ett minne att dö för: en ljum, medelålders amerikansk skådespelare vars enda anspråk på berömmelse är hans talang för riskfria biroller. Och en ljus, ung nederländsk författare som en vinternatt bestämmer sig för att helt enkelt släcka sin fräcka låga i en iskall kanal strax utanför fönstret till hans femstjärniga hotell.",
        "Vad händer när de två möts? Bara hotellets concierge vet att deras möte inte är någon slump… Han ger dem en huvudroll för resten av deras liv, och ett minne de aldrig glömmer.",
        "Only You kan spelas i ett privat rum eller en större lounge, under lunch, te eller middag, inomhus eller utomhus: helst i ett avgränsat utrymme som en trädgård, veranda, innergård eller ett torg."
      ],
      "audience": "Inte lämplig för små barn.",
      "trailerTitle": "Only You — trailer",
      "tourText": "Hade premiär den 25 september 2021 i fyra utomhusföreställningar på 30–40 minuter vid J.W. Siebbeleshof i Amsterdam, på mosaiken med Hans Andreus dikt ”Liedje”. Spelades igen vid NDSM i Amsterdam i juni 2022.",
      "riderValues": [
        "Två artister: en berättare och en musiker",
        "45 minuter",
        "Nederländska eller engelska",
        "En spelyta på minst 2 × 3 m, inomhus eller utomhus: ett privat rum, en lounge, en trädgård, en veranda, en innergård eller ett torg",
        "Ingen förstärkning behövs; gäster inom hörhåll (max 3–5 m)"
      ],
      "riderNote": "Bra att veta: den kan spelas under lunch, te eller middag. Vi behöver cirka 45 minuter före föreställningen för att kontrollera utrymmet och ljudet, och 15 minuter efteråt för att städa.",
      "creditRoles": [
        "Koncept och text",
        "Musik och sångtexter",
        "Regi"
      ],
      "bookingHeading": "Ta med Only You till din scen.",
      "bookingText": "Skriv med din lokal, dina datum och din publik."
    },
    "de": {
      "kind": "Eine Erzählshow mit Live-Musik",
      "intro": "Eine musikalische Erzählshow nach einer wahren Geschichte, von der Erzählerin Pleun van Vliet und dem Musiker Erik Sjøholm.",
      "facts": "Duo · 45 Minuten · Niederländisch oder Englisch",
      "lead": "„Im Leben braucht man nur eins: etwas ausserhalb von sich selbst, etwas, das noch nicht da ist. Eine Idee, die man erkunden will, und dann: vollendet.“",
      "about": [
        "Zwei Figuren sind verzweifelt auf der Suche nach einer Erinnerung, für die es sich zu sterben lohnt: ein lauer amerikanischer Schauspieler mittleren Alters, dessen einziger Anspruch auf Ruhm sein Talent für risikolose Nebenrollen ist. Und eine kluge junge niederländische Schriftstellerin, die sich eines Winternachts entschliesst, ihre freche Flamme einfach in einer eiskalten Gracht zu löschen, direkt vor dem Fenster seines Fünfsternehotels.",
        "Was passiert, wenn diese beiden sich begegnen? Nur der Concierge des Hotels weiss, dass ihre Begegnung kein Zufall ist … Er verschafft ihnen eine Hauptrolle für den Rest ihres Lebens und eine Erinnerung, die sie nie vergessen werden.",
        "Only You kann in einem privaten Raum oder einer grösseren Lounge gespielt werden, beim Mittagessen, Tee oder Abendessen, drinnen oder draussen: am liebsten in einem geschlossenen Bereich wie einem Garten, einer Veranda, einem Innenhof oder einem Platz."
      ],
      "audience": "Nicht für kleine Kinder geeignet.",
      "trailerTitle": "Only You — Trailer",
      "tourText": "Erstmals aufgeführt am 25. September 2021 in vier Freiluftshows von 30–40 Minuten im J.W. Siebbeleshof in Amsterdam, auf dem Mosaik mit Hans Andreus’ Gedicht „Liedje“. Wieder gespielt im NDSM in Amsterdam im Juni 2022.",
      "riderValues": [
        "Zwei Künstler: eine Erzählerin und ein Musiker",
        "45 Minuten",
        "Niederländisch oder Englisch",
        "Eine Spielfläche von mindestens 2 × 3 m, drinnen oder draussen: ein privater Raum, eine Lounge, ein Garten, eine Veranda, ein Innenhof oder ein Platz",
        "Keine Verstärkung nötig; Gäste in Hörweite (max. 3–5 m)"
      ],
      "riderNote": "Gut zu wissen: Es kann beim Mittagessen, Tee oder Abendessen gespielt werden. Wir brauchen etwa 45 Minuten vor der Show, um Raum und Klang zu prüfen, und 15 Minuten danach zum Aufräumen.",
      "creditRoles": [
        "Konzept und Text",
        "Musik und Liedtexte",
        "Bühnenregie"
      ],
      "bookingHeading": "Hol Only You auf deine Bühne.",
      "bookingText": "Schreib mir mit deinem Veranstaltungsort, deinen Daten und deinem Publikum."
    },
    "fi": {
      "kind": "Tarinaesitys live-musiikilla",
      "intro": "Musiikillinen tarinaesitys tositarinan pohjalta, tarinankertoja Pleun van Vlietin ja muusikko Erik Sjøholmin esittämänä.",
      "facts": "Duo · 45 minuuttia · hollanti tai englanti",
      "lead": "”Elämässä tarvitsee vain yhtä asiaa, jotain itsensä ulkopuolella, jotain, mitä ei vielä ole. Ideaa, jota haluaa tutkia, ja sitten: valmista.”",
      "about": [
        "Kaksi hahmoa etsii epätoivoisesti muistoa, jonka puolesta kuolla: haalea, keski-ikäinen amerikkalaisnäyttelijä, jonka ainoa maineen peruste on lahjakkuus riskittömien sivuroolien esittäjänä. Ja älykäs nuori hollantilaiskirjailija, joka eräänä talviyönä päättää yksinkertaisesti sammuttaa uhmakkaan liekkinsä jäätävään kanavaan aivan hänen viiden tähden hotellinsa ikkunan alla.",
        "Mitä tapahtuu, kun nämä kaksi kohtaavat? Vain hotellin portieeri tietää, ettei heidän kohtaamisensa ole sattumaa… Hän antaa heille pääroolin loppuelämäksi ja muiston, jota he eivät koskaan unohda.",
        "Only You voidaan esittää yksityisessä huoneessa tai isommassa salongissa, lounaan, teen tai illallisen aikana, sisällä tai ulkona: mieluiten suljetussa tilassa kuten puutarhassa, verannalla, sisäpihalla tai aukiolla."
      ],
      "audience": "Ei sovellu pienille lapsille.",
      "trailerTitle": "Only You — traileri",
      "tourText": "Esitettiin ensimmäisen kerran 25. syyskuuta 2021 neljänä 30–40 minuutin ulkoesityksenä J.W. Siebbeleshofissa Amsterdamissa, Hans Andreuksen runon ”Liedje” mosaiikin päällä. Esitettiin uudelleen NDSM:llä Amsterdamissa kesäkuussa 2022.",
      "riderValues": [
        "Kaksi esiintyjää: kertoja ja muusikko",
        "45 minuuttia",
        "Hollanti tai englanti",
        "Vähintään 2 × 3 m:n esiintymisalue sisällä tai ulkona: yksityinen huone, salonki, puutarha, veranta, sisäpiha tai aukio",
        "Vahvistusta ei tarvita; vieraat kuuluvuusetäisyydellä (enintään 3–5 m)"
      ],
      "riderNote": "Hyvä tietää: esitys voidaan esittää lounaan, teen tai illallisen aikana. Tarvitsemme noin 45 minuuttia ennen esitystä tilan ja äänen tarkistamiseen ja 15 minuuttia sen jälkeen siivoamiseen.",
      "creditRoles": [
        "Konsepti ja teksti",
        "Musiikki ja sanoitukset",
        "Lavaohjaus"
      ],
      "bookingHeading": "Tuo Only You lavallesi.",
      "bookingText": "Kirjoita minulle esityspaikkasi, päivämääräsi ja yleisösi kanssa."
    },
    "fr": {
      "kind": "Spectacle conté avec musique live",
      "intro": "Un spectacle conté musical, d'après une histoire vraie, avec la conteuse Pleun van Vliet et le musicien Erik Sjøholm.",
      "facts": "Duo · 45 minutes · en néerlandais ou en anglais",
      "lead": "« Dans la vie, il ne faut qu'une chose : quelque chose en dehors de soi, quelque chose qui n'existe pas encore. Une idée qu'on veut explorer, et voilà : c'est fait. »",
      "about": [
        "Deux personnages cherchent désespérément un souvenir pour lequel mourir : un acteur américain fade, d'âge mûr, dont l'unique titre de gloire est son talent pour les seconds rôles sans risque. Et une jeune écrivaine néerlandaise brillante qui, par une nuit d'hiver, décide d'éteindre sa flamme rebelle dans le canal glacé, juste sous la fenêtre de son hôtel cinq étoiles.",
        "Que se passe-t-il quand ces deux-là se rencontrent ? Seul le concierge de l'hôtel sait que leur rencontre n'est pas un hasard… Il leur offre le rôle principal pour le reste de leur vie et un souvenir qu'ils n'oublieront jamais.",
        "Only You peut se jouer dans une pièce privée ou un salon plus grand, pendant un déjeuner, un thé ou un dîner, à l'intérieur ou à l'extérieur : de préférence dans un espace clos comme un jardin, une véranda, une cour intérieure ou une place."
      ],
      "audience": "Ne convient pas aux jeunes enfants.",
      "trailerTitle": "Only You — bande-annonce",
      "tourText": "Créé le 25 septembre 2021 en quatre représentations en plein air de 30 à 40 minutes au J.W. Siebbeleshof à Amsterdam, sur la mosaïque du poème « Liedje » de Hans Andreus. Repris au NDSM à Amsterdam en juin 2022.",
      "riderValues": [
        "Deux interprètes : une conteuse et un musicien",
        "45 minutes",
        "Néerlandais ou anglais",
        "Espace de jeu d'au moins 2 × 3 m, à l'intérieur ou à l'extérieur : pièce privée, salon, jardin, véranda, cour ou place",
        "Pas d'amplification nécessaire ; les invités à portée d'écoute (3 à 5 m maximum)"
      ],
      "riderNote": "Bon à savoir : le spectacle peut se jouer pendant un déjeuner, un thé ou un dîner. Nous avons besoin d'environ 45 minutes avant pour vérifier le lieu et le son, et de 15 minutes après pour ranger.",
      "creditRoles": [
        "Concept et texte",
        "Musique et paroles",
        "Mise en scène"
      ],
      "bookingHeading": "Accueille Only You chez toi.",
      "bookingText": "Écris-moi avec ton lieu, tes dates et ton public."
    },
    "it": {
      "kind": "Spettacolo di narrazione con musica dal vivo",
      "intro": "Uno spettacolo musicale di narrazione tratto da una storia vera, con la narratrice Pleun van Vliet e il musicista Erik Sjøholm.",
      "facts": "Duo · 45 minuti · in olandese o in inglese",
      "lead": "«Nella vita serve una sola cosa: qualcosa fuori di sé, qualcosa che ancora non esiste. Un'idea che si vuole esplorare, e poi: fatto.»",
      "about": [
        "Due personaggi cercano disperatamente un ricordo per cui morire: un attore americano scialbo, di mezza età, la cui unica pretesa di fama è il talento per ruoli secondari senza rischi. E una giovane scrittrice olandese brillante che, in una notte d'inverno, decide semplicemente di spegnere la sua fiamma ribelle nel canale gelido proprio sotto la finestra del suo hotel a cinque stelle.",
        "Cosa succede quando questi due si incontrano? Solo il portiere dell'hotel sa che il loro incontro non è un caso… Offre loro il ruolo principale per il resto della vita e un ricordo che non dimenticheranno mai.",
        "Only You può essere rappresentato in una stanza privata o in un salotto più grande, durante un pranzo, un tè o una cena, al chiuso o all'aperto: preferibilmente in uno spazio chiuso come un giardino, una veranda, un cortile o una piazza."
      ],
      "audience": "Non adatto ai bambini piccoli.",
      "trailerTitle": "Only You — trailer",
      "tourText": "Presentato per la prima volta il 25 settembre 2021 in quattro repliche all'aperto di 30–40 minuti al J.W. Siebbeleshof di Amsterdam, sul mosaico della poesia «Liedje» di Hans Andreus. Ripreso all'NDSM di Amsterdam nel giugno 2022.",
      "riderValues": [
        "Due interpreti: una narratrice e un musicista",
        "45 minuti",
        "Olandese o inglese",
        "Spazio scenico di almeno 2 × 3 m, al chiuso o all'aperto: stanza privata, salotto, giardino, veranda, cortile o piazza",
        "Nessuna amplificazione necessaria; gli ospiti a portata d'ascolto (massimo 3–5 m)"
      ],
      "riderNote": "Utile sapere: lo spettacolo può svolgersi durante un pranzo, un tè o una cena. Ci servono circa 45 minuti prima per controllare lo spazio e l'audio e 15 minuti dopo per sistemare.",
      "creditRoles": [
        "Concept e testo",
        "Musica e testi",
        "Regia"
      ],
      "bookingHeading": "Porta Only You a casa tua.",
      "bookingText": "Scrivimi con il tuo luogo, le tue date e il tuo pubblico."
    },
    "es": {
      "kind": "Espectáculo de narración con música en directo",
      "intro": "Un espectáculo musical de narración basado en una historia real, con la narradora Pleun van Vliet y el músico Erik Sjøholm.",
      "facts": "Dúo · 45 minutos · en neerlandés o en inglés",
      "lead": "«En la vida solo hace falta una cosa: algo fuera de uno mismo, algo que todavía no existe. Una idea que se quiere explorar, y luego: hecho.»",
      "about": [
        "Dos personajes buscan desesperadamente un recuerdo por el que morir: un actor estadounidense soso, de mediana edad, cuya única fama es su talento para papeles secundarios sin riesgo. Y una joven escritora neerlandesa brillante que, una noche de invierno, decide apagar su llama rebelde en el canal helado, justo bajo la ventana de su hotel de cinco estrellas.",
        "¿Qué pasa cuando estos dos se encuentran? Solo el conserje del hotel sabe que su encuentro no es casual… Les ofrece el papel principal para el resto de sus vidas y un recuerdo que nunca olvidarán.",
        "Only You puede representarse en una habitación privada o en un salón más grande, durante un almuerzo, un té o una cena, dentro o fuera: preferiblemente en un espacio cerrado como un jardín, una galería, un patio interior o una plaza."
      ],
      "audience": "No apto para niños pequeños.",
      "trailerTitle": "Only You — tráiler",
      "tourText": "Estrenado el 25 de septiembre de 2021 en cuatro funciones al aire libre de 30 a 40 minutos en el J.W. Siebbeleshof de Ámsterdam, sobre el mosaico del poema «Liedje» de Hans Andreus. Repuesto en el NDSM de Ámsterdam en junio de 2022.",
      "riderValues": [
        "Dos intérpretes: una narradora y un músico",
        "45 minutos",
        "Neerlandés o inglés",
        "Espacio de actuación de al menos 2 × 3 m, dentro o fuera: habitación privada, salón, jardín, galería, patio o plaza",
        "No hace falta amplificación; los invitados al alcance del oído (máximo 3–5 m)"
      ],
      "riderNote": "Conviene saber: el espectáculo puede representarse durante un almuerzo, un té o una cena. Necesitamos unos 45 minutos antes para comprobar el espacio y el sonido y 15 minutos después para recoger.",
      "creditRoles": [
        "Concepto y texto",
        "Música y letras",
        "Dirección escénica"
      ],
      "bookingHeading": "Lleva Only You a tu casa.",
      "bookingText": "Escríbeme con tu recinto, tus fechas y tu público."
    },
    "pt": {
      "kind": "Espetáculo de narração com música ao vivo",
      "intro": "Um espetáculo musical de narração baseado numa história verdadeira, com a contadora Pleun van Vliet e o músico Erik Sjøholm.",
      "facts": "Duo · 45 minutos · em neerlandês ou em inglês",
      "lead": "«Na vida só é preciso uma coisa: algo fora de nós, algo que ainda não existe. Uma ideia que se quer explorar, e depois: feito.»",
      "about": [
        "Duas personagens procuram desesperadamente uma memória pela qual morrer: um ator americano insosso, de meia-idade, cuja única fama é o talento para papéis secundários sem risco. E uma jovem escritora neerlandesa brilhante que, numa noite de inverno, decide simplesmente apagar a sua chama rebelde no canal gelado mesmo debaixo da janela do seu hotel de cinco estrelas.",
        "O que acontece quando estes dois se encontram? Só o porteiro do hotel sabe que o encontro deles não é acaso… Oferece-lhes o papel principal para o resto da vida e uma memória que nunca esquecerão.",
        "Only You pode ser apresentado num quarto privado ou numa sala maior, durante um almoço, um chá ou um jantar, no interior ou no exterior: de preferência num espaço fechado como um jardim, uma varanda, um pátio ou uma praça."
      ],
      "audience": "Não é adequado a crianças pequenas.",
      "trailerTitle": "Only You — trailer",
      "tourText": "Estreado a 25 de setembro de 2021 em quatro apresentações ao ar livre de 30 a 40 minutos no J.W. Siebbeleshof, em Amesterdão, sobre o mosaico do poema «Liedje» de Hans Andreus. Retomado no NDSM, em Amesterdão, em junho de 2022.",
      "riderValues": [
        "Dois intérpretes: uma contadora e um músico",
        "45 minutos",
        "Neerlandês ou inglês",
        "Espaço de atuação de pelo menos 2 × 3 m, no interior ou no exterior: quarto privado, sala, jardim, varanda, pátio ou praça",
        "Não é necessária amplificação; os convidados ao alcance do som (no máximo 3–5 m)"
      ],
      "riderNote": "Bom saber: o espetáculo pode ser apresentado durante um almoço, um chá ou um jantar. Precisamos de cerca de 45 minutos antes para verificar o espaço e o som e de 15 minutos depois para arrumar.",
      "creditRoles": [
        "Conceito e texto",
        "Música e letras",
        "Encenação"
      ],
      "bookingHeading": "Leva Only You até à tua casa.",
      "bookingText": "Escreve-me com o teu local, as tuas datas e o teu público."
    }
  },
  "luck": {
    "sv": {
      "kind": "Berättande, levande musik och rörelse",
      "tagline": "En berättarföreställning med levande musik om önskningar och längtan",
      "intro": "En skata hittar ett gyllene mynt, och myntet går genom händerna på gestalter som var och en bär på en osagd önskan. Med Kathleen Rappolt.",
      "facts": "Duo · 60 minuter · engelska, tyska eller båda",
      "lead": "”Jag antar att vi behöver lite tur för att våra drömmar ska gå i uppfyllelse.”",
      "about": [
        "En kvinna önskar sig ett barn. En skata vill flyga bortom molnen. En ung kapten önskar sig en trygg resa, och havskungens yngsta dotter drömmer om kärlek. Ett gyllene mynt går mellan dem, och varje gång förändrar det vad som händer härnäst.",
        "Föreställningen hämtar näring från Andersens Den lilla sjöjungfrun och från det finska Kalevala, och blandar dem med personliga berättelser, levande musik och rörelse. Den växte fram ur en kort berättelse som gjordes för Story OASE Festival i Berlin 2024."
      ],
      "riderValues": [
        "Två artister: berättande, levande musik och rörelse",
        "60 minuter",
        "Engelska, tyska eller tvåspråkigt"
      ],
      "creditRoles": [
        "Av"
      ],
      "trailerTitle": "By The Touch Of A Lucky Coin — trailer",
      "bookingHeading": "Ta med By The Touch Of A Lucky Coin till din scen.",
      "bookingText": "Skriv med din lokal, dina datum och din publik."
    },
    "de": {
      "kind": "Storytelling, Live-Musik und Bewegung",
      "tagline": "Eine Erzählshow mit Live-Musik über Wünsche und Sehnsucht",
      "intro": "Eine Elster findet eine goldene Münze, und die Münze wandert durch die Hände von Figuren, die jede einen unausgesprochenen Wunsch tragen. Mit Kathleen Rappolt.",
      "facts": "Duo · 60 Minuten · Englisch, Deutsch oder beides",
      "lead": "„Ich glaube, wir brauchen ein bisschen Glück, damit unsere Träume wahr werden.“",
      "about": [
        "Eine Frau wünscht sich ein Kind. Eine Elster will über die Wolken hinausfliegen. Ein junger Kapitän wünscht sich eine sichere Reise, und die jüngste Tochter des Meerkönigs träumt von der Liebe. Eine goldene Münze wandert zwischen ihnen, und jedes Mal verändert sie, was als Nächstes geschieht.",
        "Die Show schöpft aus Andersens Kleiner Meerjungfrau und aus dem finnischen Kalevala und mischt sie mit persönlichen Geschichten, Live-Musik und Bewegung. Sie ist aus einer kurzen Erzählung entstanden, die 2024 für das Story OASE Festival in Berlin gemacht wurde."
      ],
      "riderValues": [
        "Zwei Künstler: Erzählen, Live-Musik und Bewegung",
        "60 Minuten",
        "Englisch, Deutsch oder zweisprachig"
      ],
      "creditRoles": [
        "Von"
      ],
      "trailerTitle": "By The Touch Of A Lucky Coin — Trailer",
      "bookingHeading": "Hol By The Touch Of A Lucky Coin auf deine Bühne.",
      "bookingText": "Schreib mir mit deinem Veranstaltungsort, deinen Daten und deinem Publikum."
    },
    "fi": {
      "kind": "Tarinankerrontaa, live-musiikkia ja liikettä",
      "tagline": "Tarinaesitys live-musiikilla toiveista ja kaipuusta",
      "intro": "Harakka löytää kultaisen kolikon, ja kolikko kulkee hahmojen käsien kautta, joista jokaisella on sanomaton toive. Mukana Kathleen Rappolt.",
      "facts": "Duo · 60 minuuttia · englanti, saksa tai molemmat",
      "lead": "”Taidamme tarvita pienen onnenpotkun, jotta unelmamme toteutuisivat.”",
      "about": [
        "Nainen toivoo lasta. Harakka haluaa lentää pilvien yli. Nuori kapteeni toivoo turvallista matkaa, ja merenkuninkaan nuorin tytär unelmoi rakkaudesta. Kultainen kolikko kulkee heidän välillään, ja joka kerta se muuttaa sitä, mitä tapahtuu seuraavaksi.",
        "Esitys ammentaa Andersenin Pikku merenneidosta ja suomalaisesta Kalevalasta ja sekoittaa ne henkilökohtaisiin tarinoihin, live-musiikkiin ja liikkeeseen. Se kasvoi lyhyestä tarinasta, joka tehtiin Story OASE -festivaalille Berliinissä vuonna 2024."
      ],
      "riderValues": [
        "Kaksi esiintyjää: tarinankerrontaa, live-musiikkia ja liikettä",
        "60 minuuttia",
        "Englanti, saksa tai kaksikielinen"
      ],
      "creditRoles": [
        "Tekijät"
      ],
      "trailerTitle": "By The Touch Of A Lucky Coin — traileri",
      "bookingHeading": "Tuo By The Touch Of A Lucky Coin lavallesi.",
      "bookingText": "Kirjoita minulle esityspaikkasi, päivämääräsi ja yleisösi kanssa."
    },
    "fr": {
      "kind": "Récit, musique live et mouvement",
      "tagline": "Un spectacle conté avec musique live sur les vœux et les désirs",
      "intro": "Une pie trouve une pièce d'or, et la pièce passe de main en main entre des personnages qui ont chacun un vœu secret. Avec Kathleen Rappolt.",
      "facts": "Duo · 60 minutes · anglais, allemand ou les deux",
      "lead": "« Il nous faut peut-être un petit coup de chance pour que nos rêves se réalisent. »",
      "about": [
        "Une femme souhaite un enfant. Une pie veut voler au-dessus des nuages. Un jeune capitaine espère un voyage sans danger, et la plus jeune fille du roi de la mer rêve d'amour. La pièce d'or passe de l'un à l'autre, et chaque fois elle change ce qui se passe ensuite.",
        "Le spectacle puise dans La Petite Sirène d'Andersen et dans le Kalevala finlandais, et les mêle à des histoires personnelles, à de la musique live et à du mouvement. Il est né d'un court récit créé pour le festival Story OASE à Berlin en 2024."
      ],
      "riderValues": [
        "Deux interprètes : récit, musique live et mouvement",
        "60 minutes",
        "Anglais, allemand ou bilingue"
      ],
      "creditRoles": [
        "Créateurs"
      ],
      "trailerTitle": "By The Touch Of A Lucky Coin — bande-annonce",
      "bookingHeading": "Accueille By The Touch Of A Lucky Coin sur ta scène.",
      "bookingText": "Écris-moi avec ton lieu, tes dates et ton public."
    },
    "it": {
      "kind": "Narrazione, musica dal vivo e movimento",
      "tagline": "Uno spettacolo di narrazione con musica dal vivo su desideri e aspirazioni",
      "intro": "Una gazza trova una moneta d'oro, e la moneta passa di mano in mano tra personaggi che hanno ciascuno un desiderio segreto. Con Kathleen Rappolt.",
      "facts": "Duo · 60 minuti · inglese, tedesco o entrambi",
      "lead": "«Forse ci serve un piccolo colpo di fortuna perché i nostri sogni si avverino.»",
      "about": [
        "Una donna desidera un figlio. Una gazza vuole volare oltre le nuvole. Un giovane capitano spera in un viaggio sicuro, e la figlia più giovane del re del mare sogna l'amore. La moneta d'oro passa dall'uno all'altro, e ogni volta cambia ciò che accade dopo.",
        "Lo spettacolo attinge a La sirenetta di Andersen e al Kalevala finlandese, e li mescola con storie personali, musica dal vivo e movimento. È nato da un breve racconto creato per il festival Story OASE a Berlino nel 2024."
      ],
      "riderValues": [
        "Due interpreti: narrazione, musica dal vivo e movimento",
        "60 minuti",
        "Inglese, tedesco o bilingue"
      ],
      "creditRoles": [
        "Ideatori"
      ],
      "trailerTitle": "By The Touch Of A Lucky Coin — trailer",
      "bookingHeading": "Porta By The Touch Of A Lucky Coin sul tuo palco.",
      "bookingText": "Scrivimi con il tuo luogo, le tue date e il tuo pubblico."
    },
    "es": {
      "kind": "Narración, música en directo y movimiento",
      "tagline": "Un espectáculo de narración con música en directo sobre deseos y anhelos",
      "intro": "Una urraca encuentra una moneda de oro, y la moneda pasa de mano en mano entre personajes que tienen cada uno un deseo secreto. Con Kathleen Rappolt.",
      "facts": "Dúo · 60 minutos · inglés, alemán o ambos",
      "lead": "«Quizá necesitemos un pequeño golpe de suerte para que se cumplan nuestros sueños.»",
      "about": [
        "Una mujer desea un hijo. Una urraca quiere volar por encima de las nubes. Un joven capitán espera un viaje seguro, y la hija menor del rey del mar sueña con el amor. La moneda de oro pasa de uno a otro, y cada vez cambia lo que ocurre después.",
        "El espectáculo bebe de La sirenita de Andersen y del Kalevala finlandés, y los mezcla con historias personales, música en directo y movimiento. Nació de un breve relato creado para el festival Story OASE en Berlín en 2024."
      ],
      "riderValues": [
        "Dos intérpretes: narración, música en directo y movimiento",
        "60 minutos",
        "Inglés, alemán o bilingüe"
      ],
      "creditRoles": [
        "Creadores"
      ],
      "trailerTitle": "By The Touch Of A Lucky Coin — tráiler",
      "bookingHeading": "Lleva By The Touch Of A Lucky Coin a tu escenario.",
      "bookingText": "Escríbeme con tu recinto, tus fechas y tu público."
    },
    "pt": {
      "kind": "Narração, música ao vivo e movimento",
      "tagline": "Um espetáculo de narração com música ao vivo sobre desejos e anseios",
      "intro": "Uma pega encontra uma moeda de ouro, e a moeda passa de mão em mão entre personagens que têm cada uma um desejo secreto. Com Kathleen Rappolt.",
      "facts": "Duo · 60 minutos · inglês, alemão ou ambos",
      "lead": "«Talvez precisemos de um pequeno golpe de sorte para que os nossos sonhos se realizem.»",
      "about": [
        "Uma mulher deseja um filho. Uma pega quer voar por cima das nuvens. Um jovem capitão espera uma viagem segura, e a filha mais nova do rei do mar sonha com o amor. A moeda de ouro passa de um para o outro, e de cada vez muda o que acontece a seguir.",
        "O espetáculo bebe de A Pequena Sereia de Andersen e do Kalevala finlandês, e mistura-os com histórias pessoais, música ao vivo e movimento. Nasceu de uma pequena narrativa criada para o festival Story OASE, em Berlim, em 2024."
      ],
      "riderValues": [
        "Dois intérpretes: narração, música ao vivo e movimento",
        "60 minutos",
        "Inglês, alemão ou bilingue"
      ],
      "creditRoles": [
        "Criadores"
      ],
      "trailerTitle": "By The Touch Of A Lucky Coin — trailer",
      "bookingHeading": "Leva By The Touch Of A Lucky Coin ao teu palco.",
      "bookingText": "Escreve-me com o teu local, as tuas datas e o teu público."
    }
  },
  "silaba": {
    "sv": {
      "kind": "En berättarföreställning med levande musik",
      "tagline": "En berättarföreställning om tillit och osäkerhet",
      "intro": "En mamma i Uganda skickar iväg sin dotter. En pappa från Turkiet håller på att förlora vårdnaden om sin son.",
      "about": [
        "Silaba betyder ”osynlig” på luganda, men det kan också betyda ”jag kan inte se”. Vi sitter i en båt tillsammans med Naomi Namutebi (UG), Betal Özay (TR) och Erik Sjøholm (FIN), på väg mot en ö som heter Atlantis. Är det här en dröm?",
        "På den här berättarresan flyter sanningens gräns ihop mellan råa personliga berättelser och förvridna mytologiska berättelser. Mellan berättelserna ringer ett gitarrackord, röster förenas i sång, och när vi når bryggan har en förvandling skett."
      ],
      "facts": "Tre artister · 55 minuter",
      "creditRoles": [
        "Med",
        "Regi"
      ]
    },
    "de": {
      "kind": "Eine Erzählshow mit Live-Musik",
      "tagline": "Eine Erzählshow über Vertrauen und Ungewissheit",
      "intro": "Eine Mutter in Uganda schickt ihre Tochter fort. Ein Vater aus der Türkei steht kurz davor, das Sorgerecht für seinen Sohn zu verlieren.",
      "about": [
        "Silaba bedeutet in der Sprache Luganda „unsichtbar“, kann aber auch „ich kann nicht sehen“ heissen. Wir sitzen gemeinsam in einem Boot, mit Naomi Namutebi (UG), Betal Özay (TR) und Erik Sjøholm (FIN), auf dem Weg zu einer Insel namens Atlantis. Ist das ein Traum?",
        "Auf dieser Erzählreise verschwimmt die Grenze der Wahrheit zwischen rohen persönlichen Geschichten und verdrehten mythologischen Geschichten. Zwischen den Geschichten erklingt ein Gitarrenakkord, Stimmen stimmen in den Gesang ein, und wenn wir am Steg ankommen, hat eine Verwandlung stattgefunden."
      ],
      "facts": "Drei Künstler · 55 Minuten",
      "creditRoles": [
        "Mit",
        "Regie"
      ]
    },
    "fi": {
      "kind": "Tarinaesitys live-musiikilla",
      "tagline": "Tarinaesitys luottamuksesta ja epävarmuudesta",
      "intro": "Äiti Ugandassa lähettää tyttärensä pois. Isä Turkista on menettämässä poikansa huoltajuuden.",
      "about": [
        "Silaba tarkoittaa luganda-kielellä ”näkymätön”, mutta se voi tarkoittaa myös ”en näe”. Istumme yhdessä veneessä Naomi Namutebin (UG), Betal Özayn (TR) ja Erik Sjøholmin (FIN) kanssa matkalla saarelle nimeltä Atlantis. Onko tämä unta?",
        "Tällä tarinamatkalla totuuden raja hämärtyy raakojen henkilökohtaisten tarinoiden ja vääristyneiden myyttisten tarinoiden välillä. Tarinoiden välissä kitaran sointu soi, äänet yhtyvät lauluun, ja kun saavumme laiturille, on tapahtunut muutos."
      ],
      "facts": "Kolme esiintyjää · 55 minuuttia",
      "creditRoles": [
        "Mukana",
        "Ohjaus"
      ]
    },
    "fr": {
      "kind": "Spectacle conté avec musique live",
      "tagline": "Un spectacle de contes sur la confiance et les incertitudes",
      "intro": "Une mère en Ouganda envoie sa fille au loin. Un père turc est sur le point de perdre la garde de son fils.",
      "about": [
        "En luganda, silaba signifie « invisible », mais cela peut aussi vouloir dire « je ne vois pas ». Nous sommes assis ensemble dans un bateau, avec Naomi Namutebi (UG), Betal Özay (TR) et Erik Sjøholm (FIN), en route vers une île appelée Atlantis. Est-ce un rêve ?",
        "Dans ce voyage de contes, la ligne de la vérité se brouille entre des récits personnels à vif et des récits mythologiques tordus. Entre les histoires, un accord de guitare résonne, des voix se joignent pour chanter, et quand nous arrivons au quai, une transformation a eu lieu."
      ],
      "facts": "Trois artistes · 55 minutes",
      "creditRoles": [
        "Avec",
        "Mise en scène"
      ]
    },
    "it": {
      "kind": "Spettacolo di narrazione con musica dal vivo",
      "tagline": "Uno spettacolo di storytelling su fiducia e incertezze",
      "intro": "Una madre in Uganda manda via sua figlia. Un padre turco sta per perdere l'affidamento di suo figlio.",
      "about": [
        "In lingua luganda, silaba significa «invisibile», ma può anche voler dire «non vedo». Siamo seduti insieme in una barca, con Naomi Namutebi (UG), Betal Özay (TR) ed Erik Sjøholm (FIN), diretti verso un'isola chiamata Atlantis. È un sogno?",
        "In questo viaggio di storie il confine della verità si fa sfocato tra racconti personali crudi e racconti mitologici distorti. Tra una storia e l'altra risuona un accordo di chitarra, le voci si uniscono nel canto, e quando arriviamo al molo è avvenuta una trasformazione."
      ],
      "facts": "Tre artisti · 55 minuti",
      "creditRoles": [
        "Con",
        "Regia"
      ]
    },
    "es": {
      "kind": "Espectáculo de narración con música en directo",
      "tagline": "Un espectáculo de cuentacuentos sobre la confianza y las incertidumbres",
      "intro": "Una madre en Uganda envía lejos a su hija. Un padre de Turquía está a punto de perder la custodia de su hijo.",
      "about": [
        "En lengua luganda, silaba significa «invisible», pero también puede significar «no veo». Estamos sentados juntos en un barco, con Naomi Namutebi (UG), Betal Özay (TR) y Erik Sjøholm (FIN), rumbo a una isla llamada Atlantis. ¿Es un sueño?",
        "En este viaje de historias, la línea de la verdad se desdibuja entre relatos personales crudos y relatos mitológicos retorcidos. Entre las historias suena un acorde de guitarra, las voces se unen para cantar y, cuando llegamos al muelle, ha tenido lugar una transformación."
      ],
      "facts": "Tres artistas · 55 minutos",
      "creditRoles": [
        "Con",
        "Dirección"
      ]
    },
    "pt": {
      "kind": "Espetáculo de narração com música ao vivo",
      "tagline": "Um espetáculo de contos sobre confiança e incertezas",
      "intro": "Uma mãe no Uganda manda a filha para longe. Um pai da Turquia está prestes a perder a guarda do filho.",
      "about": [
        "Em luganda, silaba significa «invisível», mas também pode significar «não vejo». Estamos sentados juntos num barco, com Naomi Namutebi (UG), Betal Özay (TR) e Erik Sjøholm (FIN), rumo a uma ilha chamada Atlantis. Será um sonho?",
        "Nesta viagem de histórias, a linha da verdade esbate-se entre relatos pessoais cruos e relatos mitológicos distorcidos. Entre as histórias soa um acorde de guitarra, as vozes juntam-se para cantar e, quando chegamos ao cais, deu-se uma transformação."
      ],
      "facts": "Três artistas · 55 minutos",
      "creditRoles": [
        "Com",
        "Encenação"
      ]
    }
  },
  "glenn": {
    "sv": {
      "tourText": "Erik utbildade sig vid Mezrab Storytelling School i Amsterdam (2020–21) och har uppträtt på festivaler i tio länder. Senast: GLENN på Erzählbühne i Berlin, oktober 2025.",
      "trailerTitle": "GLENN — trailer",
      "photoAlts": [
        "",
        "",
        "",
        "GLENN på en sida: titel, kort beskrivning och medverkande"
      ]
    },
    "de": {
      "tourText": "Erik hat an der Mezrab Storytelling School in Amsterdam gelernt (2020–21) und ist auf Festivals in zehn Ländern aufgetreten. Zuletzt: GLENN auf der Erzählbühne, Berlin, Oktober 2025.",
      "trailerTitle": "GLENN — Trailer",
      "photoAlts": [
        "",
        "",
        "",
        "GLENN auf einer Seite: Titel, Kurzbeschreibung und Mitwirkende"
      ]
    },
    "fi": {
      "tourText": "Erik opiskeli Amsterdamin Mezrab Storytelling Schoolissa (2020–21) ja on esiintynyt festivaaleilla kymmenessä maassa. Viimeksi: GLENN Erzählbühnessä Berliinissä lokakuussa 2025.",
      "trailerTitle": "GLENN — traileri",
      "photoAlts": [
        "",
        "",
        "",
        "GLENN yhdellä sivulla: nimi, lyhyt kuvaus ja tekijät"
      ]
    },
    "fr": {
      "tourText": "Erik s'est formé à la Mezrab Storytelling School d'Amsterdam (2020–21) et s'est produit dans des festivals de dix pays. Plus récemment : GLENN à l'Erzählbühne, Berlin, octobre 2025.",
      "trailerTitle": "GLENN — bande-annonce",
      "photoAlts": [
        "",
        "",
        "",
        "GLENN en une page : titre, courte description et générique"
      ]
    },
    "it": {
      "tourText": "Erik si è formato alla Mezrab Storytelling School di Amsterdam (2020–21) e si è esibito in festival di dieci paesi. Da ultimo: GLENN all'Erzählbühne di Berlino, ottobre 2025.",
      "trailerTitle": "GLENN — trailer",
      "photoAlts": [
        "",
        "",
        "",
        "GLENN in una pagina: titolo, breve descrizione e crediti"
      ]
    },
    "es": {
      "tourText": "Erik se formó en la Mezrab Storytelling School de Ámsterdam (2020–21) y ha actuado en festivales de diez países. Lo más reciente: GLENN en el Erzählbühne, Berlín, octubre de 2025.",
      "trailerTitle": "GLENN — tráiler",
      "photoAlts": [
        "",
        "",
        "",
        "GLENN en una página: título, breve descripción y créditos"
      ]
    },
    "pt": {
      "tourText": "Erik estudou na Mezrab Storytelling School, em Amesterdão (2020–21), e já se apresentou em festivais em dez países. Mais recentemente: GLENN no Erzählbühne, em Berlim, em outubro de 2025.",
      "trailerTitle": "GLENN — trailer",
      "photoAlts": [
        "",
        "",
        "",
        "GLENN numa página: título, breve descrição e créditos"
      ]
    }
  }
};
