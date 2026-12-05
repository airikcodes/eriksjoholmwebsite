"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import SongConcierge, { type SongConciergeProps } from "./SongConcierge";
import AlbumAccordion, { type AccGroup } from "./AlbumAccordion";
import ShowWindow, { ALL_SHOW_IDS, SHOW_TAGS, matchShows, type ShowTexts } from "./ShowWindow";

/* One section, three tabs (Songs, Concerts, Storytelling; Concerts is a link to its page). The concierge (heading, tabs, typed field, chips) is shared and follows the active tab:
   Songs  -> song search + cover wall;  Stories -> client-side match over the shows + the show cards.
   Both panels stay mounted (state such as open/closed is kept); the inactive one is hidden. */

type Tab = "songs" | "stories" | "concerts";
const TABS: Tab[] = ["songs", "concerts", "stories"];

export type SongsStoriesLabels = {
  tabSongs: string; tabStories: string; tabConcerts: string; concertsHref: string; tabsLabel: string;
  storyPrompt: string; storyChips: { surprise: string; english: string; families: string };
  storyNoMatch: string; storyShowAll: string;
};

export default function SongsStories({ concierge, acc, shows, labels }: {
  concierge: SongConciergeProps;
  acc: { label: string; allLabel: string; closeLabel: string; groups: AccGroup[] };
  shows: { texts: ShowTexts; quote?: { quote: string; name: string; place: string }; allLabel: string; lessLabel: string };
  labels: SongsStoriesLabels;
}) {
  const [tab, setTab] = useState<Tab>("songs");
  const [order, setOrder] = useState<string[] | null>(null);   // filtered / reordered story ids (null = all, default order)
  const [noMatch, setNoMatch] = useState(false);
  const [chip, setChip] = useState<string | null>(null);
  const uid = useId();
  const ids = {
    t: { songs: `${uid}-t-songs`, stories: `${uid}-t-stories`, concerts: `${uid}-t-concerts` },
    p: { songs: `${uid}-p-songs`, stories: `${uid}-p-stories`, concerts: `${uid}-p-concerts` },
  };
  const btnRefs = useRef<Record<Tab, HTMLButtonElement | null>>({ songs: null, stories: null, concerts: null });

  const resetStories = useCallback(() => { setOrder(null); setNoMatch(false); setChip(null); }, []);
  const choose = useCallback((t: Tab, focus = false) => {
    setTab(t);
    if (t === "concerts" || t === "stories") window.dispatchEvent(new CustomEvent("book:type", { detail: t === "concerts" ? "concert" : "story" }));   // preselect the matching type in the request section
    resetStories();
    if (focus) btnRefs.current[t]?.focus();
  }, [resetStories]);

  // Deep links: #songs, #stories (and the older #shows) open the matching tab and scroll to the section.
  useEffect(() => {
    const apply = () => {
      const h = window.location.hash;
      const t: Tab | null = h === "#stories" || h === "#shows" ? "stories" : h === "#concerts" ? "concerts" : h === "#songs" || h === "#listen" ? "songs" : null;
      if (!t) return;
      setTab(t);
      if (t === "concerts" || t === "stories") window.dispatchEvent(new CustomEvent("book:type", { detail: t === "concerts" ? "concert" : "story" }));
      requestAnimationFrame(() => {
        const el = document.getElementById("listen");
        if (!el) return;
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
        if (lenis) lenis.scrollTo(el, { duration: 1.0 }); else el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = TABS.indexOf(tab);
    let n: Tab | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = TABS[(i + 1) % TABS.length];
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = TABS[(i + TABS.length - 1) % TABS.length];
    else if (e.key === "Home") n = "songs";
    else if (e.key === "End") n = "stories";
    if (n) { e.preventDefault(); choose(n, true); }
  }

  const tabs = (
    <div className="ss-tabs ss-tabs-eq" role="tablist" aria-label={labels.tabsLabel} onKeyDown={onKey}>
      {TABS.map((t) => (
        <button
          key={t}
          ref={(el) => { btnRefs.current[t] = el; }}
          type="button"
          role="tab"
          id={ids.t[t]}
          aria-selected={tab === t}
          aria-controls={ids.p[t]}
          tabIndex={tab === t ? 0 : -1}
          className="ss-tab"
          onClick={() => choose(t)}
        >
          {t === "songs" ? labels.tabSongs : t === "stories" ? labels.tabStories : labels.tabConcerts}
        </button>
      ))}
    </div>
  );

  function onStoryQuery(q: string) {
    setChip(null);
    const found = matchShows(q, shows.texts);
    if (found.length > 0) { setOrder(found); setNoMatch(false); } else { setOrder(null); setNoMatch(true); }
  }
  function onStoryChip(id: string) {
    if (chip === id) { resetStories(); return; }
    setChip(id); setNoMatch(false);
    if (id === "surprise") setOrder([ALL_SHOW_IDS[Math.floor(Math.random() * ALL_SHOW_IDS.length)]]);
    else if (id === "english") setOrder(SHOW_TAGS.english);
    else if (id === "families") setOrder(SHOW_TAGS.families);
  }

  const status = (
    <div className="ss-status" aria-live="polite">
      {noMatch && <p>{labels.storyNoMatch}</p>}
      {order && (
        <button type="button" className="ss-reset" onClick={resetStories}>{labels.storyShowAll}</button>
      )}
    </div>
  );

  return (
    <section id="listen" aria-label={concierge.title} className="ts-section">
      <div className="ts-inner conc-split">
        <div className="conc-main hero-panel">
          <SongConcierge
            {...concierge}
            mode={tab}
            tabs={tabs}
            storyPrompt={labels.storyPrompt}
            storyChips={[
              { id: "surprise", label: labels.storyChips.surprise },
              { id: "english", label: labels.storyChips.english },
              { id: "families", label: labels.storyChips.families },
            ]}
            activeStoryChip={chip}
            onStoryQuery={onStoryQuery}
            onStoryChip={onStoryChip}
          />
          <div className="ss-panels">
            <div role="tabpanel" id={ids.p.songs} aria-labelledby={ids.t.songs} hidden={tab !== "songs"} className="ss-panel">
              <AlbumAccordion label={acc.label} allLabel={acc.allLabel} closeLabel={acc.closeLabel} groups={acc.groups} />
            </div>
            <div role="tabpanel" id={ids.p.stories} aria-labelledby={ids.t.stories} hidden={tab !== "stories"} className="ss-panel">
              <div className="bk-shows">
                <ShowWindow texts={shows.texts} quote={shows.quote} allLabel={shows.allLabel} lessLabel={shows.lessLabel} order={order} status={status} />
              </div>
            </div>
            <div role="tabpanel" id={ids.p.concerts} aria-labelledby={ids.t.concerts} hidden={tab !== "concerts"} className="ss-panel">
              <div className="ss-go"><Link href={labels.concertsHref} className="ss-reset">{labels.tabConcerts}</Link></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
