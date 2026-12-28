'use client';

import { useEffect, useState } from 'react';
import { track, readUtm } from '@/lib/track';
import { getConsent, setConsent } from '@/lib/meta-consent';

// Anonymous first-party count (no cookie, no id), sent with or without consent.
function count(event: string, song: string) {
  try { navigator.sendBeacon('/api/listen-event', JSON.stringify({ event, song })); } catch {}
}

export interface SmartLinkProps {
  songKey: string;
  title: string;
  artist: string;
  cover: string;
  platforms: { id: string; label: string; href: string }[];
  playlistUrl?: string;
  playlistLabel: string;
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

const CSS = `
html,body{background:#fff!important;color-scheme:light}
.gradient-blur,.bottom-blur-layer{display:none!important}
.sl a{color:inherit;text-decoration:none}
.sl-nav a{display:flex;align-items:center;justify-content:center;min-height:56px;padding:0;transition:opacity .15s ease}
.sl-nav a:hover{opacity:.45}
.sl-in{background:transparent;color:inherit;border:0;border-bottom:1px solid currentColor;border-radius:0;outline:0}
.sl-in::placeholder{color:inherit;opacity:.4}
.sl-send{background:transparent;border:0;border-radius:0;color:inherit;cursor:pointer;transition:opacity .15s ease}
@media (min-width:760px){.sl{align-items:center!important;padding-top:2rem!important;padding-bottom:2rem!important}.sl>div{max-width:500px!important}}
.sl-send:hover{opacity:.45}
`;

export default function SmartLink(p: SmartLinkProps) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [asked, setAsked] = useState(true); // true until we know: no flash of the question for someone who already answered
  useEffect(() => { setAsked(getConsent() !== null); }, []);
  function answer(v: 'yes' | 'no') { setConsent(v); setAsked(true); }

  useEffect(() => { count('view', p.songKey); }, [p.songKey]);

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

  function onPlatform(id: string) {
    count(id.startsWith('cover-') ? 'cover' : id.split('-')[0], p.songKey);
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
        count('signup', p.songKey);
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
    <main className="sl" style={{ '--page-solid': '#FFFFFF', '--color-ink-primary': '#0A0A0A', minHeight: '100svh', background: '#FFFFFF', color: '#0A0A0A', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: 'env(safe-area-inset-top) 0 max(1.5rem, env(safe-area-inset-bottom))', paddingBottom: asked ? undefined : '8rem' } as React.CSSProperties}>
      <style>{CSS}</style>
      <div style={{ width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column' }}>
        {/* The cover opens the same Spotify link as the word below it. No preview on the page: listening happens on Spotify or YouTube. */}
        <a href={p.platforms[0].href} target="_blank" rel="noopener noreferrer" onClick={() => onPlatform(`cover-${p.platforms[0].id}`)} aria-label={`${p.title} on ${p.platforms[0].label}`} style={{ display: 'block', width: '100%', WebkitTapHighlightColor: 'transparent' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover} alt={p.title} width={560} height={560} style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }} />
        </a>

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

          <p style={{ margin: '1.4rem 0 0', fontWeight: 400, letterSpacing: 0, textTransform: 'none', fontSize: '0.72rem', opacity: 0.55 }}>Visits and taps on this page are counted anonymously, without cookies.</p>

          {/* Fixed to the bottom of the screen so it is seen on arrival: the pixel and heatmap load only after Accept. Both answers look the same. */}
          {!asked && (
            <div role="group" aria-label={p.consentQuestion} style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 20, background: '#FFFFFF', borderTop: '1px solid #0A0A0A', padding: '0.9rem 1.1rem max(0.9rem, env(safe-area-inset-bottom))', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '0.8rem 1.4rem' }}>
              <span>{p.consentQuestion}</span>
              <span style={{ display: 'flex', gap: '0.8rem' }}>
                {(['no', 'yes'] as const).map((v) => (
                  <button key={v} type="button" className="sl-send" onClick={() => answer(v)} style={{ minHeight: 44, minWidth: 112, padding: '0 1rem', border: '1px solid #0A0A0A', font: 'inherit', letterSpacing: 'inherit', textTransform: 'inherit' }}>{v === 'no' ? p.consentNo : p.consentYes}</button>
                ))}
              </span>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
