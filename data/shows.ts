// Show pages (/stories/[slug]). To add a show: add one entry below (content from the show's own material only),
// then link it from the Stories list by adding its id to SHOW_PAGE_SLUGS (ids match components/ShowWindow.tsx).
// Show-specific copy is English; the page labels (section titles, Book, Rider...) come from dictionaries `showPage`.
// Source for GLENN: storyteller.eriksjoholm.com (content only; the page itself is built natively here).

export type ShowPhoto = { src: string; alt: string };
export type ShowRiderRow = { label: "format" | "duration" | "language" | "stage" | "lighting" | "sound"; value: string };

export type ShowPage = {
  slug: string;
  title: string;
  kind: string;                 // eyebrow above the title
  tagline: string;
  intro: string;
  facts: string;                // one line of key facts
  heroImage: string;
  heroAlt: string;
  lead: string;                 // first line of the show text
  about: string[];              // paragraphs
  trailerYoutubeId?: string;
  trailerTitle?: string;
  quotes: { text: string; name: string }[];
  tourText: string;
  venues: string[];
  photos: ShowPhoto[];
  rider: ShowRiderRow[];
  riderNote: string;
  bookingHeading: string;
  bookingText: string;
  bookingEmail: string;
  bookingSubject: string;       // used as the mailto subject
};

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
  },
];

/** Shows that have a page: the Stories list links these cards to /stories/[slug] (ids match ShowWindow's show ids). */
export const SHOW_PAGE_SLUGS: string[] = SHOW_PAGES.map((s) => s.slug);

export function getShowPage(slug: string): ShowPage | undefined {
  return SHOW_PAGES.find((s) => s.slug === slug);
}
