"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

/* Sentence-style filter: one flowing sentence, each variable part is an underlined control that opens a small listbox.
   "I'm marking [a wedding ceremony] for [around 30 guests], with [a quiet, story-led feel]."
   Reusable and controlled: pass value / onChange and the dictionary block (ui.concerts). Not wired into the landing page yet.
   - Unset slots show a muted placeholder ("any occasion"); a chosen slot shows its grammatical phrase in the accent colour.
   - Picking the selected option again clears the slot. Keyboard: Enter/Space/ArrowDown opens, arrows move, Home/End jump, Enter/Space selects, Escape closes and returns focus, Tab closes.
   - Desktop: a small popover under the slot (kept inside the viewport). 640px and narrower: a full-width bottom sheet.
   - The sentence is a full per-locale template with {occasion} {guests} {feel} placeholders (word order differs per language).
   Wording in dictionaries ui.concerts (sentence, sentenceOcc, sentenceGuests, sentenceFeel, anyOcc/anyGuests/anyFeel): DRAFT for Erik, not approved. */

export type SentenceValue = { occasion: string | null; guests: string | null; feel: string | null };
type SlotKey = keyof SentenceValue;

export type SentenceFilterUi = {
  sentence: string;
  filterOccasion: string; filterGuests: string; filterFeel: string;
  occasions: Record<string, string>; guests: Record<string, string>; feel: Record<string, string>;
  sentenceOcc: Record<string, string>; sentenceGuests: Record<string, string>; sentenceFeel: Record<string, string>;
  anyOcc: string; anyGuests: string; anyFeel: string;
};

const CSS = `
.sf { position: relative; font-family: var(--font-cormorant), 'Cormorant Garamond', Georgia, serif; font-weight: 400; font-size: clamp(1.55rem, 3.4vw, 2.35rem); line-height: 1.7; color: var(--color-ink-primary); max-width: 34ch; margin: 0; }
.sf-slot { display: inline; margin: 0; padding: 0 0.04em; border: 0; background: none; cursor: pointer; font: inherit; line-height: inherit; text-align: inherit; color: var(--accent-ink); -webkit-appearance: none; appearance: none;
  text-decoration: underline dotted; text-decoration-thickness: 2px; text-underline-offset: 0.28em; text-decoration-color: currentColor; border-radius: 3px; }
.sf-slot[data-empty="true"] { color: var(--color-ink-meta); font-style: italic; }
.sf-slot:hover { text-decoration-style: solid; }
.sf-slot[aria-expanded="true"] { text-decoration-style: solid; background: rgba(var(--fg-rgb), 0.06); }
.sf-slot:focus-visible { outline: none; box-shadow: 0 0 0 2px #E8B54D; }
.sf-pop { position: absolute; z-index: 30; min-width: min(19rem, calc(100vw - 2rem)); max-width: calc(100vw - 2rem); margin: 0; padding: 0.4rem; list-style: none; background: var(--page-solid, #FCFAF6); border: 1px solid rgba(var(--fg-rgb), 0.18); border-radius: 8px; box-shadow: 0 18px 40px rgba(0,0,0,0.28); animation: sf-in 140ms ease-out both; }
.sf-opt { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 2.75rem; padding: 0.5rem 0.85rem; border-radius: 5px; cursor: pointer; font-family: var(--font-inter); font-size: 0.95rem; line-height: 1.35; color: var(--color-ink-primary); }
.sf-opt[data-active="true"] { background: rgba(var(--fg-rgb), 0.08); }
.sf-opt[aria-selected="true"] { color: var(--accent-ink); font-weight: 600; }
.sf-opt[aria-selected="true"]::after { content: "\\2713"; font-weight: 400; }
.sf-opt:focus-visible { outline: none; box-shadow: inset 0 0 0 2px #E8B54D; }
.sf-group { padding: 0.55rem 0.85rem 0.2rem; font-family: var(--font-inter); font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-ink-meta); }
.sf-title { display: none; }
.sf-back { display: none; }
@keyframes sf-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@media (max-width: 640px) {
  .sf { max-width: none; }
  .sf-back { display: block; position: fixed; inset: 0; z-index: 29; background: rgba(0,0,0,0.38); }
  .sf-pop { position: fixed; left: 0 !important; right: 0; bottom: 0; top: auto !important; width: auto; min-width: 0; max-width: none; border-radius: 14px 14px 0 0; padding: 0.5rem 0.5rem calc(0.75rem + env(safe-area-inset-bottom)); max-height: 70svh; overflow-y: auto; animation: sf-up 180ms ease-out both; }
  .sf-title { display: block; padding: 0.6rem 0.85rem 0.35rem; font-family: var(--font-inter); font-size: 0.75rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-ink-body); }
  .sf-opt { min-height: 3rem; }
}
@keyframes sf-up { from { transform: translateY(100%); } to { transform: none; } }
@media (prefers-reduced-motion: reduce) { .sf-pop { animation: none; } }
`;

/* Optional headings inside a slot's list ("A moment" / "A concert"). When a slot has groups, its option order is the groups' ids in sequence (order[slot] is ignored). */
export type SentenceGroups = Partial<Record<SlotKey, { label: string; ids: readonly string[] }[]>>;

export default function ConcertSentenceFilter({ value, onChange, ui, order, groups }: {
  value: SentenceValue;
  onChange: (next: SentenceValue) => void;
  ui: SentenceFilterUi;
  order: { occasion: readonly string[]; guests: readonly string[]; feel: readonly string[] };
  groups?: SentenceGroups;
}) {
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const btns = useRef<Partial<Record<SlotKey, HTMLButtonElement | null>>>({});
  const pop = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<SlotKey | null>(null);
  const [cursor, setCursor] = useState(0);
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: 0, top: 0 });

  const slots: Record<SlotKey, { ids: readonly string[]; menu: Record<string, string>; phrase: Record<string, string>; any: string; label: string }> = {
    occasion: { ids: groups?.occasion ? groups.occasion.flatMap((g) => g.ids) : order.occasion, menu: ui.occasions, phrase: ui.sentenceOcc, any: ui.anyOcc, label: ui.filterOccasion },
    guests: { ids: order.guests, menu: ui.guests, phrase: ui.sentenceGuests, any: ui.anyGuests, label: ui.filterGuests },
    feel: { ids: order.feel, menu: ui.feel, phrase: ui.sentenceFeel, any: ui.anyFeel, label: ui.filterFeel },
  };

  const close = useCallback((refocus: boolean) => {
    setOpen((o) => {
      if (o && refocus) requestAnimationFrame(() => btns.current[o]?.focus());
      return null;
    });
  }, []);

  const openSlot = (k: SlotKey) => {
    const sel = slots[k].ids.indexOf(value[k] ?? "");
    setCursor(sel >= 0 ? sel : 0);
    setOpen(k);
  };

  const choose = (k: SlotKey, id: string) => {
    onChange({ ...value, [k]: value[k] === id ? null : id });
    close(true);
  };

  /* Place the popover under its slot, kept inside the viewport (the sheet on small screens is fixed and ignores this). */
  useLayoutEffect(() => {
    if (!open || !root.current) return;
    const b = btns.current[open];
    const p = pop.current;
    if (!b || !p) return;
    const rr = root.current.getBoundingClientRect();
    const br = b.getBoundingClientRect();
    let left = br.left - rr.left;
    const maxRight = window.innerWidth - 16;
    const w = p.offsetWidth;
    if (rr.left + left + w > maxRight) left = Math.max(16 - rr.left, maxRight - rr.left - w);
    setPos({ left, top: br.bottom - rr.top + 6 });
  }, [open]);

  /* Focus the active option when the list opens or the cursor moves. */
  useEffect(() => {
    if (!open) return;
    pop.current?.querySelectorAll<HTMLElement>('[role="option"]')[cursor]?.focus();
  }, [open, cursor]);

  /* Outside pointer press closes (no refocus: the user went elsewhere). */
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (pop.current?.contains(t) || btns.current[open]?.contains(t)) return;
      setOpen(null);
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open]);

  const onListKey = (e: KeyboardEvent<HTMLUListElement>, k: SlotKey) => {
    const ids = slots[k].ids;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => (c + 1) % ids.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => (c - 1 + ids.length) % ids.length); }
    else if (e.key === "Home") { e.preventDefault(); setCursor(0); }
    else if (e.key === "End") { e.preventDefault(); setCursor(ids.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(k, ids[cursor]); }
    else if (e.key === "Tab") { setOpen(null); }
  };

  const onBtnKey = (e: KeyboardEvent<HTMLButtonElement>, k: SlotKey) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openSlot(k); }
  };

  /* Split the template on {placeholders}; odd parts are slot names. */
  const parts = ui.sentence.split(/\{(occasion|guests|feel)\}/);

  return (
    <div className="sf" ref={root}>
      <style>{CSS}</style>
      {parts.map((part, i) => {
        if (i % 2 === 0) return <span key={i}>{part}</span>;
        const k = part as SlotKey;
        const s = slots[k];
        const sel = value[k];
        const text = sel ? s.phrase[sel] : s.any;
        const isOpen = open === k;
        return (
          <button
            key={i}
            ref={(el) => { btns.current[k] = el; }}
            type="button"
            className="sf-slot"
            data-empty={sel ? "false" : "true"}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-controls={isOpen ? `${uid}-${k}` : undefined}
            aria-label={`${s.label}: ${text}`}
            onClick={() => (isOpen ? close(true) : openSlot(k))}
            onKeyDown={(e) => onBtnKey(e, k)}
          >
            {text}
          </button>
        );
      })}
      {open && (
        <>
          <div className="sf-back" aria-hidden="true" onClick={() => close(false)} />
          <ul
            ref={pop}
            id={`${uid}-${open}`}
            role="listbox"
            aria-label={slots[open].label}
            className="sf-pop"
            style={{ left: pos.left, top: pos.top }}
            onKeyDown={(e) => onListKey(e, open)}
          >
            <li role="presentation" className="sf-title" aria-hidden="true">{slots[open].label}</li>
            {(groups?.[open] ?? [{ label: "", ids: slots[open].ids }]).map((g, gi, all) => {
              const base = all.slice(0, gi).reduce((n, x) => n + x.ids.length, 0);
              const opts = g.ids.map((id, j) => {
                const i = base + j;
                return (
                  <li
                    key={id}
                    role="option"
                    tabIndex={-1}
                    aria-selected={value[open] === id}
                    data-active={cursor === i}
                    className="sf-opt"
                    onMouseEnter={() => setCursor(i)}
                    onClick={() => choose(open, id)}
                  >
                    {slots[open].menu[id]}
                  </li>
                );
              });
              return g.label ? (
                <li key={g.label} role="presentation">
                  <ul role="group" aria-label={g.label} style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    <li role="presentation" className="sf-group" aria-hidden="true">{g.label}</li>
                    {opts}
                  </ul>
                </li>
              ) : opts;
            })}
          </ul>
        </>
      )}
    </div>
  );
}
