"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { BOOK_TAB_EVENT } from "@/components/BookingForm";

const PICK_EVENT = "book:pick"; // fired by the show cards (ShowWindow)

/* Quiet request row under the carousel: a small heading and two buttons. The enquiry form is collapsed until
   a button is pressed, a slide CTA links to #live-performance / #custom-song, or a show card is picked.
   BookingForm itself (tabs, validation, mailto) is unchanged; it only listens for BOOK_TAB_EVENT. */
export default function BookingDisclosure({ heading, showLabel, songLabel, children }: { heading: string; showLabel: string; songLabel: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const rid = useId();

  useEffect(() => {
    const onHash = () => { const h = window.location.hash; if (h === "#custom-song" || h === "#live-performance") setOpen(true); };
    const onPick = () => { setOpen(true); window.dispatchEvent(new CustomEvent(BOOK_TAB_EVENT, { detail: "live" })); };
    onHash();
    window.addEventListener("hashchange", onHash);
    window.addEventListener(PICK_EVENT, onPick);
    return () => { window.removeEventListener("hashchange", onHash); window.removeEventListener(PICK_EVENT, onPick); };
  }, []);

  const choose = (t: "live" | "song") => {
    setOpen(true);
    window.dispatchEvent(new CustomEvent(BOOK_TAB_EVENT, { detail: t }));
  };

  return (
    <div className="bk-quiet">
      <h2 id="shows-heading" className="bk-quiet-h font-[family-name:var(--font-cormorant)]">{heading}</h2>
      <div className="bk-ctas">
        <button type="button" className="ts-btn" aria-expanded={open} aria-controls={rid} onClick={() => choose("live")}>{showLabel}</button>
        <button type="button" className="ts-btn" aria-expanded={open} aria-controls={rid} onClick={() => choose("song")}>{songLabel}</button>
      </div>
      <div id={rid} className="bk-collapse" data-open={open} inert={!open}>
        <div className="bk-collapse-in"><div className="bk-collapse-pad">{children}</div></div>
      </div>
    </div>
  );
}
