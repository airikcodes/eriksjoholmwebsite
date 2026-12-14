'use client';

import { useEffect, useState } from 'react';
import { track, readUtm } from '@/lib/track';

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
}

export default function SmartLink(p: SmartLinkProps) {
  const [embed, setEmbed] = useState(false);
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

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
  const [primary, ...others] = p.platforms;
  const links = [...others, ...(p.playlistUrl ? [{ id: 'spotify-playlist', label: p.playlistLabel, href: p.playlistUrl }] : [])];
  const small: React.CSSProperties = { fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: ink, textDecoration: 'none', opacity: 0.75 };

  return (
    <main style={{ minHeight: '100svh', background: 'var(--page-solid)', color: ink, display: 'flex', justifyContent: 'center', padding: '2.5rem 1.5rem 14rem' }}>
      <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: '1.6rem', textAlign: 'center' }}>
        {/* The cover is the play button: a tap loads Spotify's player. */}
        {embed ? (
          <iframe
            title={p.title}
            src={`https://open.spotify.com/embed/track/${p.spotifyTrackId}?theme=0`}
            width="100%" height="152" style={{ border: 0, borderRadius: 12 }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"
          />
        ) : (
          <button type="button" onClick={openPlayer} aria-label={p.playLabel} style={{ position: 'relative', padding: 0, border: 0, background: 'none', cursor: 'pointer', display: 'block', width: '100%' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.cover} alt={p.title} width={360} height={360} style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }} />
            <span aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 64, height: 64, borderRadius: '50%', background: 'rgba(20,16,12,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ marginLeft: 4, borderStyle: 'solid', borderWidth: '11px 0 11px 18px', borderColor: 'transparent transparent transparent #fff' }} />
            </span>
          </button>
        )}

        <div>
          <h1 style={{ fontFamily: 'var(--font-inter)', fontWeight: 500, fontSize: '1.7rem', lineHeight: 1.2, margin: 0 }}>{p.title}</h1>
          <p style={{ ...small, margin: '0.45rem 0 0', opacity: 0.6 }}>{p.artist}</p>
        </div>

        {primary && (
          <a href={primary.href} target="_blank" rel="noopener noreferrer" onClick={() => onPlatform(primary.id)}
            style={{ display: 'block', padding: '0.95rem 1rem', background: 'var(--accent-ink)', color: '#14100C', textDecoration: 'none', fontFamily: 'var(--font-inter)', fontSize: '0.8rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
            {p.platformsHeading} {primary.label}
          </a>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {links.map((pl) => (
            <a key={pl.id} href={pl.href} target="_blank" rel="noopener noreferrer" onClick={() => onPlatform(pl.id)}
              style={{ ...small, opacity: 1, display: 'block', padding: '0.8rem 1rem', border: '1px solid rgba(232,224,212,0.28)' }}>{pl.label}</a>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(232,224,212,0.2)', paddingTop: '1.4rem', textAlign: 'left' }}>
          <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.9rem', margin: '0 0 0.8rem' }}>{p.signupHeading}</p>
          {state === 'success' ? (
            <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.85rem', color: 'var(--accent-ink)', margin: 0 }}>{p.signupDone}</p>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" disabled={state === 'loading'}
                  style={{ flex: 1, minWidth: 0, background: '#fff', border: '1px solid #111', color: '#111', fontFamily: 'var(--font-inter)', fontSize: '1rem', padding: '0.7rem 0.9rem', borderRadius: 0 }} />
                <button type="submit" disabled={state === 'loading'} style={{ background: 'transparent', border: '1px solid rgba(232,224,212,0.5)', color: ink, fontFamily: 'var(--font-inter)', fontSize: '0.75rem', letterSpacing: '0.16em', textTransform: 'uppercase', padding: '0 1.1rem', cursor: 'pointer', opacity: state === 'loading' ? 0.5 : 1 }}>
                  {state === 'loading' ? '…' : p.signupButton}
                </button>
              </div>
              <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontFamily: 'var(--font-inter)', fontSize: '0.72rem', lineHeight: 1.45, opacity: 0.65 }}>
                <input type="checkbox" required style={{ marginTop: '0.15rem', flex: 'none' }} />
                <span>{p.signupConsent}</span>
              </label>
              {state === 'error' && <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.8rem', margin: 0 }}>{p.signupError}</p>}
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
