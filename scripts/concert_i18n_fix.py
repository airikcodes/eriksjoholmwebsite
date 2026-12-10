# Fills concert strings that were still English in the other 7 dictionaries (found in the 2026-12-09 night audit).
# Only replaces a value when it is still identical to the English one, so existing translations are never touched.
import json
T = {
 "ui.concerts.concepts.endless.text": {
  "de": "Ein Abend rund um meine EP Endless.", "es": "Una velada en torno a mi EP Endless.", "sv": "En kväll kring min EP Endless.",
  "fi": "Ilta EP:ni Endless ympärillä.", "it": "Una serata costruita attorno al mio EP Endless.", "fr": "Une soirée autour de mon EP Endless.", "pt": "Uma noite em torno do meu EP Endless."},
 "ui.concerts.concepts.gone.text": {
  "de": "Ein Abend rund um meine Single Gone von 2024, entstanden mit Mistasy.", "es": "Una velada en torno a mi single Gone de 2024, hecho con Mistasy.",
  "sv": "En kväll kring min singel Gone från 2024, gjord tillsammans med Mistasy.", "fi": "Ilta vuoden 2024 singleni Gone ympärillä; kappale syntyi yhdessä Mistasyn kanssa.",
  "it": "Una serata costruita attorno al mio singolo Gone del 2024, realizzato con Mistasy.", "fr": "Une soirée autour de mon single Gone de 2024, réalisé avec Mistasy.",
  "pt": "Uma noite em torno do meu single Gone de 2024, feito com Mistasy."},
 "ui.concerts.concepts.old-silk-road.text": {
  "de": "Ein Abend rund um meine Single Old Silk Road von 2024.", "es": "Una velada en torno a mi single Old Silk Road de 2024.",
  "sv": "En kväll kring min singel Old Silk Road från 2024.", "fi": "Ilta vuoden 2024 singleni Old Silk Road ympärillä.",
  "it": "Una serata costruita attorno al mio singolo Old Silk Road del 2024.", "fr": "Une soirée autour de mon single Old Silk Road de 2024.",
  "pt": "Uma noite em torno do meu single Old Silk Road de 2024."},
 "ui.concerts.concepts.seasons.name": {
  "de": "Lieder der Jahreszeiten", "es": "Canciones de las estaciones", "sv": "Årstidernas sånger", "fi": "Vuodenaikojen lauluja",
  "it": "Canzoni delle stagioni", "fr": "Chansons des saisons", "pt": "Canções das estações"},
 "ui.concerts.occasions.seasons": {
  "de": "Lieder der Jahreszeiten", "es": "Canciones de las estaciones", "sv": "Årstidernas sånger", "fi": "Vuodenaikojen lauluja",
  "it": "Canzoni delle stagioni", "fr": "Chansons des saisons", "pt": "Canções das estações"},
 "ui.concerts.concepts.seasons.text": {
  "de": "Eine Reihe von Konzerten durch das Jahr, jedes rund um eine Jahreszeit, mit Liedern und Geschichten.",
  "es": "Una serie de conciertos de temporada, cada uno en torno a una estación del año, con canciones e historias.",
  "sv": "En serie konserter genom året, var och en kring en årstid, med sånger och berättelser.",
  "fi": "Konserttisarja vuoden mittaan: jokainen konsertti rakentuu yhden vuodenajan ympärille, lauluin ja tarinoin.",
  "it": "Una serie di concerti stagionali, ciascuno costruito attorno a una stagione dell'anno, con canzoni e storie.",
  "fr": "Une série de concerts au fil de l'année, chacun autour d'une saison, avec des chansons et des histoires.",
  "pt": "Uma série de concertos ao longo do ano, cada um em torno de uma estação, com canções e histórias."},
 "ui.concerts.sentenceOcc.endless": {
  "de": "einen Abend rund um Endless", "es": "una velada en torno a Endless", "sv": "en kväll kring Endless", "fi": "ilta Endless-EP:n ympärillä",
  "it": "una serata attorno a Endless", "fr": "une soirée autour d'Endless", "pt": "uma noite em torno de Endless"},
 "ui.concerts.sentenceOcc.gone": {
  "de": "einen Abend rund um Gone", "es": "una velada en torno a Gone", "sv": "en kväll kring Gone", "fi": "ilta Gone-singlen ympärillä",
  "it": "una serata attorno a Gone", "fr": "une soirée autour de Gone", "pt": "uma noite em torno de Gone"},
 "ui.concerts.sentenceOcc.old-silk-road": {
  "de": "einen Abend rund um Old Silk Road", "es": "una velada en torno a Old Silk Road", "sv": "en kväll kring Old Silk Road",
  "fi": "ilta Old Silk Road -singlen ympärillä", "it": "una serata attorno a Old Silk Road", "fr": "une soirée autour d'Old Silk Road",
  "pt": "uma noite em torno de Old Silk Road"},
 "ui.concerts.sentenceOcc.langs-med-vagen": {
  "de": "einen Abend rund um Längs med vägen", "es": "una velada en torno a Längs med vägen", "sv": "en kväll kring Längs med vägen",
  "fi": "ilta Längs med vägen -albumin ympärillä", "it": "una serata attorno a Längs med vägen", "fr": "une soirée autour de Längs med vägen",
  "pt": "uma noite em torno de Längs med vägen"},
 "ui.concerts.sentenceOcc.seasons": {
  "de": "ein Jahreszeitenkonzert", "es": "un concierto de temporada", "sv": "en årstidskonsert", "fi": "vuodenaikakonsertti",
  "it": "un concerto stagionale", "fr": "un concert de saison", "pt": "um concerto de estação"},
 "ui.concerts.sentenceOcc.live": {
  "de": "ein Konzert", "es": "un concierto", "sv": "en konsert", "fi": "konsertti", "it": "un concerto", "fr": "un concert", "pt": "um concerto"},
 "ui.concerts.doors.company.name": {
  "de": "Für Firmen", "es": "Para empresas", "sv": "För företag", "fi": "Yrityksille", "it": "Per le aziende", "fr": "Pour les entreprises", "pt": "Para empresas"},
 "ui.concerts.doors.company.text": {
  "de": "Musik für euren Teamanlass, euer Dinner, euren Launch oder eure Weihnachtsfeier, abgestimmt auf Raum und Stimmung.",
  "es": "Música para vuestro evento de equipo, cena, lanzamiento o fiesta de Navidad, adaptada al espacio y al ambiente.",
  "sv": "Musik till ert teamevent, er middag, lansering eller julfest, anpassad efter rummet och stämningen.",
  "fi": "Musiikkia tiimitapahtumaan, illalliselle, lanseeraukseen tai pikkujouluihin, tilan ja tunnelman mukaan.",
  "it": "Musica per l'evento del vostro team, la cena, il lancio o la festa di Natale, pensata per lo spazio e l'atmosfera.",
  "fr": "De la musique pour votre événement d'équipe, votre dîner, votre lancement ou votre fête de Noël, adaptée au lieu et à l'ambiance.",
  "pt": "Música para o evento da sua equipa, jantar, lançamento ou festa de Natal, à medida do espaço e do ambiente."},
 "ui.concerts.doors.company.how": {
  "de": "Erzähl mir vom Anlass, vom Raum und von der Stimmung, und ich schlage eine Besetzung vor.",
  "es": "Cuéntame cómo es el evento, el espacio y el ambiente, y te propongo una formación.",
  "sv": "Berätta om evenemanget, rummet och stämningen, så föreslår jag en sättning.",
  "fi": "Kerro tapahtumasta, tilasta ja tunnelmasta, niin ehdotan kokoonpanoa.",
  "it": "Raccontami dell'evento, dello spazio e dell'atmosfera, e ti propongo una formazione.",
  "fr": "Parlez-moi de l'événement, du lieu et de l'ambiance, et je vous proposerai une formation.",
  "pt": "Fale-me do evento, do espaço e do ambiente, e eu sugiro uma formação."},
 "ui.concerts.doors.company.write": {
  "de": "Schreib mir zu eurem Anlass", "es": "Escríbeme sobre vuestro evento", "sv": "Skriv till mig om ert evenemang", "fi": "Kirjoita minulle tapahtumastanne",
  "it": "Scrivimi del vostro evento", "fr": "Écrivez-moi au sujet de votre événement", "pt": "Escreva-me sobre o seu evento"},
 "ui.concerts.doors.private.text": {
  "de": "Musik für deine Leute: eine Feier, ein Geburtstag oder ein Abend zu Hause oder im Garten.",
  "es": "Música para los tuyos: una ceremonia, un cumpleaños o una velada en casa o en el jardín.",
  "sv": "Musik för dina närmaste: en ceremoni, en födelsedag eller en kväll hemma eller i trädgården.",
  "fi": "Musiikkia omalle väelle: juhlahetkeen, syntymäpäiville tai iltaan kotona tai puutarhassa.",
  "it": "Musica per le persone a te care: una cerimonia, un compleanno o una serata a casa o in giardino.",
  "fr": "De la musique pour vos proches : une cérémonie, un anniversaire ou une soirée à la maison ou au jardin.",
  "pt": "Música para os seus: uma cerimónia, um aniversário ou uma noite em casa ou no jardim."},
 "ui.concerts.doors.stage.text": {
  "de": "Konzerte in Clubs und an Festivals, und mein Albumkonzert Walkabout.",
  "es": "Conciertos en salas y festivales, y mi concierto del álbum Walkabout.",
  "sv": "Konserter på scener och festivaler, och min albumkonsert Walkabout.",
  "fi": "Konsertteja klubeilla ja festivaaleilla sekä albumikonserttini Walkabout.",
  "it": "Concerti nei locali e ai festival, e il mio concerto dell'album Walkabout.",
  "fr": "Des concerts en salle et en festival, et mon concert de l'album Walkabout.",
  "pt": "Concertos em salas e festivais, e o meu concerto do álbum Walkabout."},
 "ui.concerts.doors.stage.more": {
  "de": "Alle Besetzungen und Tourdaten", "es": "Todas las formaciones y fechas", "sv": "Alla sättningar och turnédatum", "fi": "Kaikki kokoonpanot ja keikkapäivät",
  "it": "Tutte le formazioni e le date", "fr": "Toutes les formations et les dates", "pt": "Todas as formações e datas"},
 "ui.concerts.groups.ceremonies.text": {
  "de": "Ein paar Lieder in dem Moment, der zählt.", "es": "Unas canciones en el momento que importa.", "sv": "Några sånger i stunden som betyder något.",
  "fi": "Muutama laulu siihen hetkeen, jolla on merkitystä.", "it": "Qualche canzone nel momento che conta.", "fr": "Quelques chansons au moment qui compte.",
  "pt": "Algumas canções no momento que importa."},
 "ui.concerts.groups.privateConcerts.name": {
  "de": "Privatkonzerte", "es": "Conciertos privados", "sv": "Privata konserter", "fi": "Yksityiskonsertit", "it": "Concerti privati", "fr": "Concerts privés", "pt": "Concertos privados"},
 "ui.concerts.groups.privateConcerts.text": {
  "de": "Ein ganzer Abend für deine Leute.", "es": "Una velada entera para los tuyos.", "sv": "En hel kväll för dina närmaste.", "fi": "Kokonainen ilta omalle väelle.",
  "it": "Un'intera serata per le persone a te care.", "fr": "Toute une soirée pour vos proches.", "pt": "Uma noite inteira para os seus."},
 "ui.concerts.doors.private.name": {
  "de": "Für dich", "es": "Para ti", "sv": "För dig", "fi": "Sinulle", "it": "Per te", "fr": "Pour vous", "pt": "Para si"},
 "ui.concerts.doors.stage.name": {
  "de": "Auf der Bühne", "es": "En el escenario", "sv": "På scen", "fi": "Lavalla", "it": "Sul palco", "fr": "Sur scène", "pt": "Em palco"},
 "ui.concerts.groups.ceremonies.name": {
  "de": "Feiern und Zeremonien", "es": "Ceremonias", "sv": "Ceremonier", "fi": "Juhlahetket", "it": "Cerimonie", "fr": "Cérémonies", "pt": "Cerimónias"},
}
def get(d, path):
    for k in path.split('.'): d = d[k]
    return d
def put(d, path, v):
    ks = path.split('.')
    for k in ks[:-1]: d = d[k]
    d[ks[-1]] = v
en = json.load(open('dictionaries/en.json'))
for l in ['de','es','sv','fi','it','fr','pt']:
    f = f'dictionaries/{l}.json'; d = json.load(open(f)); n = 0
    for path, tr in T.items():
        try:
            if get(d, path) == get(en, path) and tr[l] != get(en, path): put(d, path, tr[l]); n += 1
        except KeyError: pass
    json.dump(d, open(f, 'w'), indent=2, ensure_ascii=False); open(f, 'a').write('\n')
    print(l, 'replaced', n)
