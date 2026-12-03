"use client";

import { useEffect, useState, type FormEvent } from "react";

export type BookCopy = {
  formTitle: string;
  name: string; namePh: string;
  org: string; orgPh: string;
  email: string; emailPh: string;
  piece: string; unsure: string; customSong: string;
  when: string; whenPh: string;
  about: string; aboutPh: string;
  eventLabel: string; eventPh: string; chips: string[];   // type of event: the options are the audience list
  submit: string; hint: string; subject: string; error: string;
};

const TO = "erik@eriksjoholm.com";
const PIECES = ["GLENN", "The Donkey's Jaw", "Freedombird", "Fox Fire", "Myths Unplugged", "The Whistler of Dreams", "Only You", "A Touch of Luck"];
const PICK_EVENT = "book:pick"; // fired by the show cards (ShowWindow)

// No mail server is set up for this site, so the enquiry opens the visitor's own
// email app with everything filled in. Nothing is sent from the site itself.
export default function BookingForm({ c }: { c: BookCopy }) {
  const [err, setErr] = useState(false);
  const [piece, setPiece] = useState(c.unsure);

  useEffect(() => {
    const on = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (PIECES.includes(v)) setPiece(v);
    };
    window.addEventListener(PICK_EVENT, on);
    return () => window.removeEventListener(PICK_EVENT, on);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (!get("name") || !get("email")) { setErr(true); return; }
    setErr(false);
    const body = [
      `${c.name}: ${get("name")}`,
      `${c.org}: ${get("org")}`,
      `${c.email}: ${get("email")}`,
      get("event") ? `${c.eventLabel} ${get("event")}` : "",
      `${c.piece} ${get("piece")}`,
      `${c.when} ${get("when")}`,
      "",
      `${c.about}`,
      get("about"),
    ].join("\n");
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(`${c.subject}: ${get("name")}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form id="bk-form" className="bk-form" onSubmit={onSubmit} noValidate>
      <h3 className="bk-title font-[family-name:var(--font-cormorant)]">{c.formTitle}</h3>
      <label htmlFor="bk-name">{c.name}</label>
      <input id="bk-name" name="name" autoComplete="name" placeholder={c.namePh} required />
      <label htmlFor="bk-org">{c.org}</label>
      <input id="bk-org" name="org" autoComplete="organization" placeholder={c.orgPh} />
      <label htmlFor="bk-email">{c.email}</label>
      <input id="bk-email" name="email" type="email" autoComplete="email" placeholder={c.emailPh} required />
      <label htmlFor="bk-event">{c.eventLabel}</label>
      <select id="bk-event" name="event" defaultValue="">
        <option value="">{c.eventPh}</option>
        {c.chips.map((x) => <option key={x}>{x}</option>)}
      </select>
      <label htmlFor="bk-piece">{c.piece}</label>
      <select id="bk-piece" name="piece" value={piece} onChange={(e) => setPiece(e.target.value)}>
        <option>{c.unsure}</option>
        <option>{c.customSong}</option>
        {PIECES.map((p) => <option key={p}>{p}</option>)}
      </select>
      <label htmlFor="bk-when">{c.when}</label>
      <input id="bk-when" name="when" placeholder={c.whenPh} />
      <label htmlFor="bk-about">{c.about}</label>
      <textarea id="bk-about" name="about" placeholder={c.aboutPh} />
      {err && <p className="bk-err" role="alert">{c.error}</p>}
      <button type="submit" className="ts-btn ts-btn--solid">{c.submit}</button>
      <p className="bk-hint">{c.hint}</p>
    </form>
  );
}
