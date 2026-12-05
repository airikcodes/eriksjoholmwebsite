"use client";

import { useState, useRef, useEffect, type FormEvent, type ReactNode } from "react";

const SPOTIFY_ARTIST = "https://open.spotify.com/artist/1UpcgaCHBwic2IqUQ3hHdp";
const TIDAL_ARTIST   = "https://tidal.com/artist/47687355";

function tidalSearch(q: string) {
  return `https://tidal.com/search?q=${encodeURIComponent(q + " Erik Sjøholm")}`;
}

function extractTrackId(url: string): string | null {
  const m = url.match(/open\.spotify\.com\/track\/([A-Za-z0-9]+)/);
  return m ? m[1] : null;
}

const catalog = [
  {
    id:          "lycka",
    title:       "Lycka",
    subtitle:    "2026",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   tidalSearch("Lycka"),
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e026ed0b3388394820c3aac27c5",
    description: "A Swedish word for happiness — and a song that actually earns it.",
    mood: ["new", "latest", "recent", "fresh", "now", "happy", "joy", "joyful", "light", "warm", "summer", "lycka", "swedish", "glad"],
  },
  {
    id:          "wake-up",
    title:       "Wake Up",
    subtitle:    "Most played · 14k streams",
    spotifyLink: "https://open.spotify.com/track/5QKRx4B5ToIdKAcmaw093P",
    tidalLink:   tidalSearch("Wake Up"),
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0207610e85bfa96181ab8d9a68",
    description: "The most-streamed moment — a gentle push toward the morning.",
    mood: ["popular", "known", "familiar", "best", "top", "played", "loved", "favourite", "favorite", "wake", "morning", "start", "energy", "upbeat", "motivat", "drive", "focus", "get up"],
  },
  {
    id:          "night",
    title:       "The Night Is Long",
    subtitle:    "That Never Finds The Day · 2024",
    spotifyLink: "https://open.spotify.com/track/2hApCQl0DQfhkEutJFOxVV",
    tidalLink:   tidalSearch("The Night Is Long"),
    coverArt:    "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e24ed1a9271e2c63964dfcb2",
    description: "Written for the hours that refuse to pass — when the ceiling is the only audience.",
    mood: ["unexpected", "different", "dark", "deep", "hidden", "rare", "night", "sad", "melanchol", "lonely", "slow", "quiet", "calm", "still", "soft", "late", "insomniac", "sleepless", "long", "brooding", "3am", "can't sleep"],
  },
  {
    id:          "ashes",
    title:       "Ashes",
    subtitle:    "Erik Sjøholm",
    spotifyLink: "https://open.spotify.com/track/6tcU3CmHiLKfbRNyTL5Evo",
    tidalLink:   tidalSearch("Ashes"),
    coverArt:    "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0256cb815bf3ed91d4650047b2",
    description: "What remains when everything burns down — and the strange quiet after.",
    mood: ["ashes", "loss", "grief", "burned", "end", "aftermath", "remains", "sorrow", "heavy", "destruction", "fire", "ruins", "weight"],
  },
  {
    id:          "midnight-sun",
    title:       "Midnight Sun",
    subtitle:    "with Mistasy",
    spotifyLink: "https://open.spotify.com/track/7KAFu2ouup81IBB6AnQZkM",
    tidalLink:   tidalSearch("Midnight Sun"),
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0248bb1b76bfb10f76e72d6cae",
    description: "A collaboration born under Scandinavian midsummer light.",
    mood: ["midnight sun", "scandinavia", "nordic", "summer night", "bright", "arctic", "white night", "endless day", "northern", "majestic", "wonder"],
  },
  {
    id:          "matsawana",
    title:       "Matsawana",
    subtitle:    "Erik Sjøholm",
    spotifyLink: "https://open.spotify.com/track/0ap55kADfSNkisbVEWJWrr",
    tidalLink:   tidalSearch("Matsawana"),
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02350ba1fef0246915e4b7986a",
    description: "Between languages, between continents — a song that refuses to stay in one place.",
    mood: ["matsawana", "world", "global", "unique", "different", "unexpected", "surprise", "exotic", "african", "intercultural", "journey", "travel"],
  },
  {
    id:          "magari",
    title:       "Magari",
    subtitle:    "with Mistasy",
    spotifyLink: "https://open.spotify.com/track/37US5z8tYa3VWQoqiRAjRF",
    tidalLink:   tidalSearch("Magari"),
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0207610e85bfa96181ab8d9a68",
    description: "Italian for 'maybe' — and all the longing that lives in that small word.",
    mood: ["italian", "bittersweet", "longing", "nostalgic", "romantic", "maybe", "distant", "wistful", "tender", "dream", "wish", "hopeful", "desire", "yearning"],
  },
  {
    id:          "gone",
    title:       "Gone",
    subtitle:    "with Mistasy",
    spotifyLink: "https://open.spotify.com/track/0Ii1bB6sc3ZyXUE5QGzqgB",
    tidalLink:   tidalSearch("Gone"),
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0207610e85bfa96181ab8d9a68",
    description: "The quiet that follows when someone has left, and the air still holds their shape.",
    mood: ["gone", "loss", "missing", "absent", "empty", "leaving", "goodbye", "end", "over", "away", "breakup", "separation", "departed", "farewell", "vanish"],
  },
  {
    id:          "välkommen",
    title:       "Välkommen hem",
    subtitle:    "with The Sjöholm Family Band",
    spotifyLink: "https://open.spotify.com/track/5NGZlytj1yXPqCZp9zexhr",
    tidalLink:   tidalSearch("Välkommen hem"),
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02788af0fc581b37226b2b54ec",
    description: "A homecoming song written with family — for everyone who's ever returned somewhere.",
    mood: ["home", "family", "welcome", "return", "belonging", "together", "reunion", "roots", "cozy", "hearth", "swedish", "coming home", "hygge"],
  },
  {
    id:          "barndomsåren",
    title:       "Barndomsåren",
    subtitle:    "Pargas 98 · with Emil Nordström",
    spotifyLink: "https://open.spotify.com/track/2x00pPFmK8lgkyPeW401Gu",
    tidalLink:   tidalSearch("Barndomsåren Pargas"),
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e028cc91fad2d8dc06c518ecf27",
    description: "Childhood summers in Pargas, Finland — caught in amber before they could escape.",
    mood: ["childhood", "memory", "memories", "past", "growing up", "youth", "finland", "pargas", "old", "remember", "innocen", "school", "friend", "nineties", "98", "nostalgia"],
  },

  // ── Not yet individually on Spotify — link to artist page ─────────────
  {
    id:          "guardian-angel",
    title:       "Guardian Angel",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    null as string | null,
    description: "Written in gratitude — for the people who stay when it's hardest to.",
    mood: ["guardian", "angel", "protect", "divine", "safe", "sacred", "spiritual", "watching over", "comfort", "heaven", "blessed", "tender", "care"],
  },
  {
    id:          "one-last-waltz",
    title:       "One Last Waltz",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02be9f68df643e48907377661d",
    description: "A graceful ending — for the dance that can't last and the moment before it stops.",
    mood: ["waltz", "dance", "last dance", "final", "slow dance", "ballroom", "tender farewell", "last time", "ending", "graceful", "bittersweet", "farewell"],
  },
  {
    id:          "origin-of-love",
    title:       "The Origin Of Love",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    null as string | null,
    description: "The question that started everything — where does love actually come from?",
    mood: ["love", "origin", "beginning of love", "where love comes from", "deep love", "profound", "source", "foundation", "root", "pure love", "heartfelt"],
  },
  {
    id:          "the-letter",
    title:       "The Letter",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    null as string | null,
    description: "Words that were never sent — or maybe should have been.",
    mood: ["letter", "writing", "words", "message", "correspondence", "distance", "longing by letter", "handwritten", "pen", "send", "wrote", "read"],
  },
  {
    id:          "if-you-believe",
    title:       "If You Believe",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0262c4628ac70bc7feb7571f1d",
    description: "An open question about faith — not the religious kind, the everyday kind.",
    mood: ["believe", "faith", "hope", "conviction", "trust", "question", "doubt", "possibility", "what if", "inspiration", "spiritual", "uplifting"],
  },
  {
    id:          "ray-of-light",
    title:       "Ray Of Light",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e020f153dc346e5135fc50c96e1",
    description: "The feeling just after the weight lifts — when you can finally breathe again.",
    mood: ["light", "ray", "hope", "brightness", "emerging", "dawn", "optimism", "lifting", "relief", "shining", "breakthrough", "sun", "beam"],
  },
  {
    id:          "compromise",
    title:       "Compromise",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e020f153dc346e5135fc50c96e1",
    description: "The cost of staying — and whether it's ever the right price to pay.",
    mood: ["compromise", "tension", "middle ground", "relationship", "difficult", "negotiation", "between", "give and take", "struggle", "decision", "balance", "conflict"],
  },
  {
    id:          "sanden",
    title:       "Sanden I Min Hand",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02a3617845d60b2e0a31a33e4d",
    description: "Sand through your fingers — a Swedish meditation on time and letting go.",
    mood: ["sand", "hand", "fleeting", "time", "impermanent", "slipping away", "letting go", "momentary", "transient", "swedish", "poetic", "fragile"],
  },
  {
    id:          "langs-med-vagen",
    title:       "Längs Med Vägen",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02a76303c4d3c06fcf1bfaf925",
    description: "Along the road — the songs that play when the scenery does the thinking.",
    mood: ["road", "journey", "along the way", "travel", "reflection", "swedish", "path", "wander", "life journey", "passing", "scenic", "contemplative"],
  },
  {
    id:          "la-latina",
    title:       "La Latina",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    null as string | null,
    description: "A neighbourhood in Madrid that stayed with him — all rhythm and warm stone.",
    mood: ["latin", "latina", "spain", "madrid", "neighbourhood", "rhythm", "warm", "mediterranean", "dance", "vibrant", "street", "culture", "spanish"],
  },
  {
    id:          "in-the-beginning",
    title:       "In The Beginning",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    null as string | null,
    description: "Before the noise — the clear, quiet moment at the start of something.",
    mood: ["beginning", "origin", "start", "creation", "first", "genesis", "story", "birth", "initial", "once upon", "primordial", "founding"],
  },
  {
    id:          "sooner-or-later",
    title:       "Sooner Or Later",
    subtitle:    "Erik Sjøholm",
    spotifyLink: SPOTIFY_ARTIST,
    tidalLink:   TIDAL_ARTIST,
    coverArt:    null as string | null,
    description: "The patient side of fate — knowing something is coming and waiting for it anyway.",
    mood: ["sooner or later", "waiting", "inevitability", "patience", "time", "eventual", "will happen", "destiny", "fate", "coming", "anticipation", "resigned"],
  },
];

// Tracks whose mood words genuinely appear in the text (no guessing).
function moodHits(input: string): Track[] {
  const lower = input.toLowerCase();

  const scored = catalog.map((track) => ({
    track,
    score: track.mood.reduce(
      (sum, phrase) => (lower.includes(phrase) ? sum + phrase.split(" ").length : sum),
      0
    ),
  }));

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((s) => s.track);
}

type Track = (typeof catalog)[0] & { matchedLine?: string };

// ── Lyrics matching (server: /api/concierge, lib/lyrics-search.ts) ───────────
interface LyricHit {
  slug: string; title: string; meta?: string; coverImage?: string;
  spotifyUrl?: string; tidalUrl?: string; description?: string;
  line: string; lang: string; orig: boolean; score: number;
}

const normTitle = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");

function hitToTrack(hit: LyricHit): Track {
  const existing = catalog.find((t) => t.id === hit.slug || normTitle(t.title) === normTitle(hit.title));
  if (existing) return { ...existing, matchedLine: hit.line };
  return {
    id:          hit.slug,
    title:       hit.title,
    subtitle:    hit.meta ?? "Erik Sjøholm",
    spotifyLink: hit.spotifyUrl ?? SPOTIFY_ARTIST,
    tidalLink:   hit.tidalUrl ?? tidalSearch(hit.title),
    coverArt:    hit.coverImage ?? null,
    description: hit.description ?? "",
    mood:        [],
    matchedLine: hit.line,
  };
}

async function fetchLyricHits(q: string): Promise<{ tracks: Track[]; pure: boolean }> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 2500);
  try {
    const r = await fetch(`/api/concierge?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
    if (!r.ok) return { tracks: [], pure: false };
    const { hits, pure } = (await r.json()) as { hits: LyricHit[]; pure?: boolean };
    return { tracks: hits.map(hitToTrack), pure: !!pure };
  } catch {
    return { tracks: [], pure: false };
  } finally {
    clearTimeout(timer);
  }
}

function ResultCard({ track, onDismiss, playLabel, closeLabel, dismissLabel }: { track: Track; onDismiss: (id: string) => void; playLabel: string; closeLabel: string; dismissLabel: string }) {
  const trackId = extractTrackId(track.spotifyLink);
  // The Spotify embed only comes in dark (or cover-tinted) — loud on paper — and three
  // iframes per search are heavy. So it stays closed until someone asks for a preview.
  const [playing, setPlaying] = useState(false);
  const linkStyle = { fontFamily: "var(--font-inter)", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase" as const, color: "var(--color-ink-meta)" };

  return (
    <div
      className="card-settle"
      style={{
        background:     "rgba(var(--page-rgb),0.92)",
        border:         "1px solid rgba(200,146,42,0.2)",
        borderRadius:   "var(--radius-m)",
        backdropFilter: "blur(16px)",
        overflow:       "hidden",
      }}
    >
      {/* Header: cover art + title + description + dismiss */}
      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start", padding: "1.25rem 1.25rem 1rem" }}>
        {/* Cover art */}
        {track.coverArt ? (
          <img
            src={track.coverArt}
            alt={track.title}
            width={68}
            height={68}
            style={{ width: 68, height: 68, objectFit: "cover", flexShrink: 0, opacity: 0.9, borderRadius: "var(--radius-s)" }}
          />
        ) : (
          <div
            style={{
              width:      68,
              height:     68,
              flexShrink: 0,
              background: "linear-gradient(135deg, rgba(200,146,42,0.12), rgba(200,146,42,0.04))",
              border:     "1px solid rgba(200,146,42,0.15)",
            }}
          />
        )}

        {/* Text block */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            className="font-[family-name:var(--font-cormorant)] font-light"
            style={{ fontSize: "1.25rem", color: "var(--color-ink-primary)", lineHeight: 1.2 }}
          >
            {track.title}
          </p>
          <p
            style={{
              fontFamily:    "var(--font-inter)",
              fontSize:      "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color:         "var(--color-ink-meta)",
              marginTop:     "0.2rem",
            }}
          >
            {track.subtitle}
          </p>
          {track.matchedLine && (
            <p
              className="font-[family-name:var(--font-cormorant)]"
              style={{
                fontSize:   "1.05rem",
                fontStyle:  "italic",
                lineHeight: 1.4,
                color:      "var(--color-ink-primary)",
                marginTop:  "0.55rem",
                paddingLeft: "0.7rem",
                borderLeft: "2px solid rgba(200,146,42,0.55)",
              }}
            >
              “{track.matchedLine}”
            </p>
          )}
          {track.description && (
            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize:   "0.78rem",
                color:      "var(--color-ink-body)",
                marginTop:  "0.5rem",
                lineHeight: 1.55,
              }}
            >
              {track.description}
            </p>
          )}
          {/* Links — always quiet; the embedded preview opens on request */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem 1.25rem", marginTop: "0.75rem" }}>
            {trackId && (
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                aria-expanded={playing}
                style={{ ...linkStyle, color: "var(--accent-ink)" }}
                className="hover:opacity-70 transition-opacity duration-200"
              >
                {playing ? closeLabel : playLabel}
              </button>
            )}
            <a href={track.spotifyLink} target="_blank" rel="noopener noreferrer" style={linkStyle} className="hover:text-[#1DB954] transition-colors duration-200">
              Spotify
            </a>
            <a href={track.tidalLink} target="_blank" rel="noopener noreferrer" style={linkStyle} className="hover:text-[#00FFFF] transition-colors duration-200">
              Tidal
            </a>
          </div>
        </div>

        {/* Dismiss */}
        <button
          onClick={() => onDismiss(track.id)}
          aria-label={dismissLabel}
          style={{ color: "var(--color-ink-meta)", fontSize: "1.25rem", lineHeight: 1, flexShrink: 0 }}
          className="hover:text-[color:var(--accent-ink)] transition-colors duration-200"
        >
          ×
        </button>
      </div>

      {/* Spotify embed — only loaded once a preview is requested */}
      {trackId && playing && (
        <div style={{ padding: "0 1.25rem 1.25rem" }}>
          <iframe
            src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ display: "block" }}
          />
        </div>
      )}
    </div>
  );
}

interface TimeSlots {
  morning: string; afternoon: string; evening: string; night: string;
}

export interface SongConciergeProps {
  mode?:           "songs" | "stories" | "concerts";
  tabs?:           ReactNode;   // segmented toggle, rendered under the heading
  storyPrompt?:    string;      // greeting typed in the field in stories mode
  storyChips?:     { id: string; label: string }[];
  activeStoryChip?: string | null;
  onStoryQuery?:   (q: string) => void;
  onStoryChip?:    (id: string) => void;
  preamble?:       string;
  subtitle?:       string;   // smaller line under the title
  title?:          string;   // the visible section heading ("Songs")
  heading?:        string;   // the greeting typed into the field (time-of-day swap applies)
  timeSlots?:      TimeSlots;
  timeReplace?:    string;
  chipLatest?:     string;
  chipMostPlayed?: string;
  chipUnexpected?: string;
  chipSad?:        string;
  chipHappy?:      string;
  playPreview?:    string;
  closePreview?:   string;
  dismiss?:        string;
  noMatch?:        string;
  /** Newest release, computed server-side from data/works.ts (lib/latest-release.ts). */
  latest?:         { slug: string; title: string; meta?: string; coverImage?: string; spotifyUrl?: string; tidalUrl?: string; description?: string } | null;
}

export default function SongConcierge({
  mode           = "songs",
  tabs,
  storyPrompt    = "",
  storyChips     = [],
  activeStoryChip = null,
  onStoryQuery,
  onStoryChip,
  preamble       = "",
  title          = "Songs",
  subtitle       = "",
  heading        = "What song can I play for you?",
  timeSlots,
  timeReplace    = "right now",
  chipLatest     = "Latest Release",
  chipMostPlayed = "Most Played",
  chipUnexpected = "Unexpected",
  chipSad        = "Something sad",
  chipHappy      = "Something happy",
  latest         = null,
  playPreview    = "Play preview",
  closePreview   = "Close preview",
  dismiss        = "Dismiss",
  noMatch        = "Nothing matches that exactly — here are three places to start.",
}: SongConciergeProps) {
  const [input, setInput]       = useState("");
  const [results, setResults]   = useState<Track[]>([]);
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [busy, setBusy]       = useState(false);
  const [notice, setNotice]   = useState("");
  const [typed, setTyped]     = useState("");
  const [tabHidden, setTabHidden] = useState(false);
  const [onScreen, setOnScreen]   = useState(true);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const [displayHeading, setDisplayHeading] = useState(heading);
  const [displayStory, setDisplayStory] = useState(storyPrompt);
  useEffect(() => {
    if (!timeSlots) return;
    const hour = new Date().getHours();
    let slot: string;
    if      (hour >= 5  && hour < 12) slot = timeSlots.morning;
    else if (hour >= 12 && hour < 17) slot = timeSlots.afternoon;
    else if (hour >= 17 && hour < 21) slot = timeSlots.evening;
    else                              slot = timeSlots.night;
    // Deferred to the effect on purpose: the server's clock isn't the visitor's local
    // time, so swapping in the time-of-day heading before hydration would mismatch the
    // server-rendered markup.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (slot) { setDisplayHeading(heading.replace(timeReplace, slot)); setDisplayStory(storyPrompt.replace(timeReplace, slot)); }
  }, [heading, storyPrompt, timeSlots, timeReplace]);
  const greeting = mode === "stories" && displayStory ? displayStory : displayHeading;

  // The question never wraps: the heading is nowrap and shrinks (px, via --ch-size) until it fits its container.
  useEffect(() => {
    const h = headingRef.current;
    const box = h?.parentElement;
    if (!h || !box) return;
    const fit = () => {
      h.style.removeProperty("--ch-size");
      const avail = box.clientWidth, w = h.scrollWidth;
      if (w > avail && avail > 0) h.style.setProperty("--ch-size", `${Math.max(14, parseFloat(getComputedStyle(h).fontSize) * (avail / w) * 0.99)}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    document.fonts?.ready.then(fit);
    document.fonts?.load('1em "Erik Hand"').then(fit).catch(() => {});   // handwriting trial: re-fit once it has loaded
    return () => ro.disconnect();
  }, [title]);

  const songChips = [
    { label: chipLatest,     id: "latest" },
    { label: chipMostPlayed, id: "wake-up" },
    { label: chipUnexpected, id: "night" },
  ];
  const chips = mode === "stories" ? storyChips : songChips;

  // The three modes live in the field itself: the placeholder cycles through their labels, and typing one of
  // them (current locale or English) runs the same mode the buttons used to.
  const labels = chips.map((c) => c.label);
  const modeFor = (q: string) => {
    const k = q.trim().toLowerCase();
    const en = ["latest release", "most played", "unexpected"];
    const i = songChips.findIndex((c, n) => c.label.trim().toLowerCase() === k || en[n] === k);
    return i >= 0 ? songChips[i].id : null;
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Typewriter hint over the empty field: types a phrase, holds, erases, moves on. Stops on focus, with text,
  // when the tab is hidden or the field is off-screen, and never animates under reduced motion.
  const phrases = [greeting];   // the field greets with the question; it types once, holds, and the field stays usable
  const running = !reduced && !focused && input === "" && !tabHidden && onScreen;
  const tw = useRef({ idx: 0, len: 0, mode: "type" as "type" | "hold" | "erase" | "gap" | "done" });
  useEffect(() => {
    const on = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", on);
    const el = inputRef.current;
    const io = el ? new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 }) : null;
    if (el && io) io.observe(el);
    return () => { document.removeEventListener("visibilitychange", on); io?.disconnect(); };
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- mount/prop-sync state set; moving it would change timing or cause a hydration flash
  useEffect(() => { tw.current = { idx: 0, len: 0, mode: "type" }; setTyped(""); }, [greeting]);
  // switching tab starts the other mode clean: field, results and chip state reset
  // eslint-disable-next-line react-hooks/set-state-in-effect -- mount/prop-sync state set; moving it would change timing or cause a hydration flash
  useEffect(() => { setInput(""); setResults([]); setNotice(""); setActiveChip(null); }, [mode]);
  useEffect(() => {
    if (!running) return;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      const st = tw.current;
      const phrase = phrases[st.idx % phrases.length];
      let delay = 70;
      if (st.mode === "done") return;   // typed once: the greeting stays, the caret keeps blinking
      if (st.mode === "type") {
        st.len += 1; setTyped(phrase.slice(0, st.len));
        if (st.len >= phrase.length) { st.mode = "done"; return; } else delay = 60 + Math.random() * 30;
      } else if (st.mode === "hold") { st.mode = "erase"; delay = 35; }
      else if (st.mode === "erase") {
        st.len -= 1; setTyped(phrase.slice(0, Math.max(st.len, 0)));
        if (st.len <= 0) { st.len = 0; st.idx += 1; st.mode = "gap"; delay = 380; } else delay = 35;
      } else { st.mode = "type"; delay = 120; }
      t = setTimeout(step, delay);
    };
    t = setTimeout(step, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, greeting]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const q = input.trim();
    if (!q || busy) return;
    if (mode === "stories") { onStoryQuery?.(q); inputRef.current?.blur(); return; }
    const m = modeFor(q);
    if (m) { handleChip(m); return; }
    setActiveChip(null);
    setBusy(true);
    // Lyrics first (they carry the matching line), then genuine mood matches. The guessed
    // defaults only appear when nothing else matched, so results stay relevant.
    const { tracks: lyric, pure } = await fetchLyricHits(q);
    if (pure && lyric.length > 0) {                 // "something new", "most popular", "in Swedish"…
      setNotice("");
      setResults(lyric);
    } else {
      const mood  = moodHits(q);
      const seen = new Set<string>();
      const merged: Track[] = [];
      for (const t of [...lyric, ...mood]) {
        const k = normTitle(t.title);
        if (seen.has(k)) continue;
        seen.add(k);
        merged.push(t);
        if (merged.length === 3) break;
      }
      if (merged.length > 0) { setNotice(""); setResults(merged); }
      else { setNotice(noMatch); setResults(varietyPicks()); }   // honest miss + three different doors in
    }
    setBusy(false);
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  }

  function varietyPicks(): Track[] {
    const pool = catalog.filter((t) => t.id !== "wake-up");
    const rnd = pool[Math.floor(Math.random() * pool.length)];
    const lat = latest
      ? hitToTrack({ slug: latest.slug, title: latest.title, meta: latest.meta, coverImage: latest.coverImage, spotifyUrl: latest.spotifyUrl, tidalUrl: latest.tidalUrl, description: latest.description, line: "", lang: "", orig: true, score: 1 })
      : catalog[0];
    const top = catalog.find((t) => t.id === "wake-up") ?? catalog[1];
    return [lat, top, rnd].filter((t, i, a) => a.findIndex((x) => normTitle(x.title) === normTitle(t.title)) === i);
  }

  function handleChip(id: string) {
    setNotice("");
    setActiveChip(id);
    setInput("");
    if (id === "latest" && latest) {
      setResults([hitToTrack({ slug: latest.slug, title: latest.title, meta: latest.meta, coverImage: latest.coverImage,
        spotifyUrl: latest.spotifyUrl, tidalUrl: latest.tidalUrl, description: latest.description, line: "", lang: "", orig: true, score: 1 })]);
    } else {
      setResults([catalog.find((t) => t.id === (id === "latest" ? "lycka" : id)) ?? catalog[0]]);
    }
    inputRef.current?.blur();
  }

  function handleDismiss(id: string) {
    setResults((prev) => {
      const next = prev.filter((t) => t.id !== id);
      if (next.length === 0) { setActiveChip(null); setInput(""); }
      return next;
    });
  }

  return (
    <div
      className="w-full max-w-lg mx-auto"
      style={{ paddingTop: "clamp(5rem, 12vh, 7rem)", paddingBottom: "2rem" }}
    >
      {preamble && (
        <p
          className="concierge-preamble font-[family-name:var(--font-cormorant)] font-light text-center"
          style={{ fontSize: "clamp(1.15rem, 2.8vw, 1.35rem)", letterSpacing: "0.03em", lineHeight: 1.85, marginBottom: "1.1rem" }}
        >
          {preamble}
        </p>
      )}
      <h2
        ref={headingRef}
        className={`concierge-heading${subtitle ? " has-sub" : ""} home-title font-[family-name:var(--font-cormorant)] font-light text-center`}
        style={{ fontSize: "clamp(1.65rem, 3.8vw, 2rem)", lineHeight: 1.65, letterSpacing: "0.02em", marginBottom: "2rem" }}
      >
        {title}
      </h2>
      {subtitle && <p className="bk-sub concierge-sub">{subtitle}</p>}
      {tabs}

      {/* Input */}
      <form onSubmit={handleSubmit} className="relative concierge-form" hidden={mode === "concerts"}>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (results.length > 0 && !activeChip) { setResults([]); setNotice(""); }
          }}
          className="concierge-input"
          aria-label={greeting}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{ width: "100%", padding: "1.1rem 3rem 1.1rem 1.25rem", fontSize: "0.95rem", letterSpacing: "0.02em", fontFamily: "var(--font-inter)" }}
        />
        {input === "" && !focused && (
          <span className="concierge-ph" data-still={reduced ? "true" : "false"} aria-hidden="true">
            <span>{reduced ? phrases[0] : typed}</span><i className="concierge-caret" />
          </span>
        )}
        <button
          type="submit"
          aria-label="Send"
          className="concierge-btn absolute right-4 top-1/2 -translate-y-1/2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </form>
      <div className="conc-quick" hidden={mode === "concerts"} role="group" aria-label={labels.slice(0, 3).join(" / ")}>
        {chips.map((c) => (
          <button key={c.id} type="button" className="conc-quick-btn" aria-pressed={(mode === "stories" ? activeStoryChip : activeChip) === c.id} onClick={() => (mode === "stories" ? onStoryChip?.(c.id) : handleChip(c.id))}>{c.label}</button>
        ))}
      </div>

      {mode === "songs" && results.length > 0 && (
        <div ref={resultsRef} className="flex flex-col gap-3 concierge-results" style={{ marginTop: "2rem" }}>
          {notice && (
            <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.85rem", color: "var(--color-ink-meta)", textAlign: "center", margin: "0 0 0.5rem" }}>{notice}</p>
          )}
          {results.map((track) => (
            <ResultCard key={track.id} track={track} onDismiss={handleDismiss} playLabel={playPreview} closeLabel={closePreview} dismissLabel={dismiss} />
          ))}
        </div>
      )}
    </div>
  );
}
