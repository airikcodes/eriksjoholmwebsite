import { newEventId, sendServer } from "./track";

// Shared Meta Pixel loader + consent storage (used by the site-wide banner and the inline choice on /listen).
export const PIXEL_ID = "3259562681023735";
export const KEY = "meta-pixel-consent";

export function getConsent(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

export function setConsent(value: "yes" | "no") {
  try { localStorage.setItem(KEY, value); } catch {}
  if (value === "yes") loadPixel();
}

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: Fbq;
};
type FbWindow = Window & { fbq?: Fbq; _fbq?: Fbq };

export function loadPixel() {
  const w = window as FbWindow;
  if (w.fbq) return;
  const fbq: Fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else (fbq.queue as unknown[]).push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  w.fbq = fbq;
  w._fbq = fbq;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  fbq("init", PIXEL_ID);
  const pvId = newEventId();
  fbq("track", "PageView", {}, { eventID: pvId });
  sendServer("PageView", undefined, pvId);
}
