// Campaign tracking helpers. Everything is a no-op until the visitor has accepted the Meta Pixel in the consent banner
// (ConsentPixel only creates window.fbq after "Accept"), so nothing here can send data without consent.
type FbWindow = Window & { fbq?: (...args: unknown[]) => void };

export function newEventId(): string {
  try { return crypto.randomUUID(); } catch { return `${Date.now()}-${Math.random().toString(36).slice(2)}`; }
}

function cookie(name: string): string | undefined {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

// Server copy of an event (Conversions API). Same event_id as the Pixel call, so Meta counts it once.
// Only reached after consent, because the Pixel (window.fbq) exists only after "Accept".
export function sendServer(event: string, params: Record<string, unknown> | undefined, eventId: string) {
  try {
    let fbc = cookie('_fbc');
    if (!fbc) {
      const id = new URLSearchParams(window.location.search).get('fbclid');
      if (id) fbc = `fb.1.${Date.now()}.${id}`;
    }
    fetch('/api/meta-events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({ event, event_id: eventId, params, url: window.location.href, fbp: cookie('_fbp'), fbc }),
    }).catch(() => {});
  } catch {}
}

export function track(event: string, params?: Record<string, unknown>, custom = false) {
  if (typeof window === 'undefined') return;
  const fbq = (window as FbWindow).fbq;
  if (!fbq) return;
  const eventId = newEventId();
  fbq(custom ? 'trackCustom' : 'track', event, params, { eventID: eventId });
  sendServer(event, params, eventId);
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

// Read UTMs from the address. Kept in sessionStorage so they survive a language switch or reload on the same visit.
export function readUtm(): Utm {
  if (typeof window === 'undefined') return {};
  const out: Utm = {};
  const q = new URLSearchParams(window.location.search);
  for (const k of UTM_KEYS) {
    const v = q.get(k);
    if (v) out[k] = v.slice(0, 100);
  }
  try {
    if (Object.keys(out).length) sessionStorage.setItem('utm', JSON.stringify(out));
    else {
      const saved = sessionStorage.getItem('utm');
      if (saved) return JSON.parse(saved) as Utm;
    }
  } catch {}
  return out;
}
