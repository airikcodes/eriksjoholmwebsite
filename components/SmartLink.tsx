'use client';

import { useEffect, useRef, useState } from 'react';
import { track, readUtm } from '@/lib/track';
import { getConsent, setConsent } from '@/lib/meta-consent';

export interface SmartLinkProps {
  title: string;
  artist: string;
  cover: string;
  spotifyTrackId: string;
  platforms: { id: string; label: string; href: string }[];
  playlistUrl?: string;
  playlistLabel: string;
  playLabel: string;
  platformsHeading: string;
  signupHeading: string;
  signupSub: string;
  signupButton: string;
  signupDone: string;
  signupError: string;
  signupConsent: string;
  consentQuestion: string;
  consentNo: string;
  consentYes: string;
}

type SpController = { addListener: (event: string, cb: () => void) => void; play: () => void };
type SpApi = { createController: (el: HTMLElement, opts: Record<string, unknown>, cb: (c: SpController) => void) => void };
type SpWindow = Window & { onSpotifyIframeApiReady?: (api: SpApi) => void; __spApi?: SpApi };

const CSS = `
html,body{background:#fff!important;color-scheme:light}
.gradient-blur,.bottom-blur-layer{display:none!important}
.sl a{color:inherit;text-decoration:none}
.sl-nav a{display:flex;align-items:center;justify-content:center;min-height:56px;padding:0;transition:opacity .15s ease}
.sl-nav a:hover{opacity:.45}
.sl-in{background:transparent;color:inherit;border:0;border-bottom:1px solid currentColor;border-radius:0;outline:0}
.sl-in::placeholder{color:inherit;opacity:.4}
.sl-send{background:transparent;border:0;color:inherit;cursor:pointer;transition:opacity .15s ease}
@media (min-width:760px){.sl{align-items:center!important;padding-top:2rem!important;padding-bottom:2rem!important}.sl>div{max-width:500px!important}}
.sl-send:hover{opacity:.45}
`;

export default function SmartLink(p: SmartLinkProps) {
  const [embed, setEmbed] = useState(false);
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [asked, setAsked] = useState(true); // true until we know: no flash of the question for someone who already answered
  useEffect(() => { setAsked(getConsent() !== null); }, []);
  function answer(v: 'yes' | 'no') { setConsent(v); setAsked(true); }

  // Spotify's player loads after the first tap and starts playing by itself (one tap, not two). Plain iframe is the fallback.
  const holder = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    if (!embed || !holder.current) return;
    const w = window as SpWindow;
    const mount = (api: SpApi) => {
      if (!holder.current) return;
      api.createController(holder.current, { uri: `spotify:track:${p.spotifyTrackId}`, width: '100%', height: 80 }, (c) => {
        c.addListener('ready', () => c.play());
      });
    };
    if (w.__spApi) { mount(w.__spApi); return; }
    w.onSpotifyIframeApiReady = (api) => { w.__spApi = api; mount(api); };
    const sc = document.createElement('script');
    sc.src = 'https://open.spotify.com/embed/iframe-api/v1';
    sc.async = true;
    sc.onerror = () => setFallback(true);
    document.body.appendChild(sc);
    const t = setTimeout(() => { if (!w.__spApi) setFallback(true); }, 6000);
    return () => clearTimeout(t);
  }, [embed, p.spotifyTrackId]);

  // Capture UTMs on arrival, and fire a custom ViewContent-style event once the pixel exists (it loads after consent).
  useEffect(() => {
    readUtm();
    const t = setInterval(() => {
      if ((window as unknown as { fbq?: unknown }).fbq) {
        track('ViewContent', { content_name: p.title, content_type: 'smartlink' });
        clearInterval(t);
      }
    }, 800);
    const stop = setTimeout(() => clearInterval(t), 20000);
    return () => { clearInterval(t); clearTimeout(stop); };
  }, [p.title]);

  // Spotify's player (and its cookies) loads only after the visitor taps play.
  function openPlayer() {
    setEmbed(true);
    track('PreviewPlay', { content_name: p.title }, true);
  }

  function onPlatform(id: string) {
    track('PlatformClick', { platform: id, content_name: p.title }, true);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, ...readUtm(), source: 'smartlink' }),
      });
      if (res.ok) {
        track('Lead', { content_name: p.title });
        setState('success');
        setEmail('');
      } else setState('error');
    } catch {
      setState('error');
    }
  }

  const ink = 'var(--color-ink-primary)';
  const line = '1px solid rgba(10,10,10,0.14)'; // thin dividers: cover | links | newsletter | tracking

  return (
    <main className="sl" style={{ '--page-solid': '#FFFFFF', '--color-ink-primary': '#0A0A0A', minHeight: '100svh', background: '#FFFFFF', color: '#0A0A0A', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: 'env(safe-area-inset-top) 0 max(1.5rem, env(safe-area-inset-bottom))' } as React.CSSProperties}>
      <style>{CSS}</style>
      <div style={{ width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column' }}>
        {/* The cover is the play button and stays on screen. A tap adds Spotify's small player underneath instead of replacing the cover. */}
        <button type="button" onClick={openPlayer} disabled={embed} aria-label={p.playLabel} style={{ position: 'relative', padding: 0, border: 0, background: 'none', cursor: embed ? 'default' : 'pointer', display: 'block', width: '100%', WebkitTapHighlightColor: 'transparent' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover} alt={p.title} width={560} height={560} style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }} />
          {!embed && (
            <span aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 72, height: 72, borderRadius: '50%', background: 'rgba(20,16,12,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ marginLeft: 5, borderStyle: 'solid', borderWidth: '12px 0 12px 20px', borderColor: 'transparent transparent transparent #fff' }} />
            </span>
          )}
        </button>
        {embed && (
          <div style={{ padding: '0.6rem 0.6rem 0' }}>
            {fallback ? (
              <iframe
                title={p.title}
                src={`https://open.spotify.com/embed/track/${p.spotifyTrackId}?theme=0`}
                width="100%" height="80" style={{ border: 0, display: 'block', borderRadius: 12 }}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              />
            ) : (
              <div style={{ minHeight: 80 }}><div ref={holder} /></div>
            )}
          </div>
        )}

        {/* The cover art already carries the title and name; keep them for screen readers and search. */}
        <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>{p.title} — {p.artist}</h1>

        {/* One system: small uppercase type, same size everywhere, edge to edge. Position does the talking. */}
        <nav className="sl-nav" aria-label="Listen and follow" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', margin: '0.7rem 0 0', padding: '0 1.1rem', borderTop: line, borderBottom: line, fontFamily: 'var(--font-inter)', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.06em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
          {p.platforms.map((pl) => (
            <a key={pl.id} href={pl.href} target="_blank" rel="noopener noreferrer" onClick={() => onPlatform(pl.id)}>{pl.label}</a>
          ))}
        </nav>

        <div style={{ padding: '1.5rem 1.1rem 0', fontFamily: 'var(--font-inter)', fontWeight: 500, fontSize: 'clamp(0.78rem, 3.3vw, 0.9rem)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {state === 'success' ? (
            <p style={{ margin: 0 }}>{p.signupDone}</p>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.8rem' }}>
                <span>{p.signupHeading}</span>
                <input className="sl-in" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" aria-label="Email" disabled={state === 'loading'}
                  style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-inter)', fontWeight: 400, fontSize: '1rem', letterSpacing: 0, textTransform: 'none', padding: '0.4rem 0' }} />
                <button className="sl-send" type="submit" disabled={state === 'loading'} style={{ font: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit', padding: '0.4rem 0', opacity: state === 'loading' ? 0.4 : undefined }}>
                  {state === 'loading' ? '…' : p.signupButton}
                </button>
              </div>
              <label style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', fontWeight: 400, letterSpacing: 0, textTransform: 'none', fontSize: '0.78rem', opacity: 0.7 }}>
                <input type="checkbox" required style={{ flex: 'none' }} />
                <span>{p.signupConsent}</span>
              </label>
              {state === 'error' && <p style={{ margin: 0 }}>{p.signupError}</p>}
            </form>
          )}

          {!asked && (
            <div role="group" aria-label={p.consentQuestion} style={{ margin: '1.5rem -1.1rem 0', padding: '0.9rem 1.1rem 0', borderTop: line, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <span>{p.consentQuestion}</span>
              <span style={{ display: 'flex', gap: '1.2rem' }}>
                <button type="button" className="sl-send" onClick={() => answer('no')} style={{ padding: '0.5rem 0', font: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit' }}>{p.consentNo}</button>
                <button type="button" className="sl-send" onClick={() => answer('yes')} style={{ padding: '0.5rem 0', font: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit' }}>{p.consentYes}</button>
              </span>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
