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

  const btn: React.CSSProperties = {
    display: 'block', width: '100%', textAlign: 'center', padding: '0.95rem 1rem',
    border: '1px solid rgba(232,224,212,0.35)', color: 'var(--color-ink-primary)', textDecoration: 'none',
    fontFamily: 'var(--font-inter)', fontSize: '0.8rem', letterSpacing: '0.18em', textTransform: 'uppercase',
    background: 'transparent',
  };

  return (
    <main style={{ minHeight: '100svh', background: 'var(--page-solid)', color: 'var(--color-ink-primary)', display: 'flex', justifyContent: 'center', padding: '2rem 1.25rem 14rem' }}>
      <div style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
        {/* Cover art doubles as the play button: a tap loads Spotify's player. */}
        <button type="button" onClick={embed ? undefined : openPlayer} aria-label={p.playLabel} style={{ position: 'relative', padding: 0, border: 0, background: 'none', cursor: embed ? 'default' : 'pointer', display: 'block', width: '100%' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover} alt={p.title} width={420} height={420} style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }} />
          {!embed && (
            <span aria-hidden style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 72, height: 72, borderRadius: '50%', background: 'rgba(20,16,12,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ marginLeft: 5, borderStyle: 'solid', borderWidth: '13px 0 13px 22px', borderColor: 'transparent transparent transparent #fff' }} />
            </span>
          )}
        </button>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--font-inter)', fontWeight: 500, fontSize: '2rem', lineHeight: 1.15, margin: 0 }}>{p.title}</h1>
          <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.8rem', letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7, margin: '0.5rem 0 0' }}>{p.artist}</p>
        </div>

        {embed ? (
          <iframe
            title={p.title}
            src={`https://open.spotify.com/embed/track/${p.spotifyTrackId}?theme=0`}
            width="100%" height="152" style={{ border: 0, borderRadius: 12 }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"
          />
        ) : (
          <button type="button" onClick={openPlayer} style={{ ...btn, background: 'var(--accent-ink)', color: '#14100C', borderColor: 'var(--accent-ink)', cursor: 'pointer' }}>
            {p.playLabel}
          </button>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.6, margin: 0, textAlign: 'center' }}>{p.platformsHeading}</p>
          {p.platforms.map((pl) => (
            <a key={pl.id} href={pl.href} target="_blank" rel="noopener noreferrer" onClick={() => onPlatform(pl.id)} style={btn}>{pl.label}</a>
          ))}
          {p.playlistUrl && (
            <a href={p.playlistUrl} target="_blank" rel="noopener noreferrer" onClick={() => onPlatform('spotify-playlist')} style={btn}>{p.playlistLabel}</a>
          )}
        </div>

        <div style={{ borderTop: '1px solid rgba(232,224,212,0.2)', paddingTop: '1.4rem' }}>
          <h2 style={{ fontFamily: 'var(--font-inter)', fontWeight: 500, fontSize: '1.4rem', margin: '0 0 0.4rem' }}>{p.signupHeading}</h2>
          <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.85rem', lineHeight: 1.5, opacity: 0.75, margin: '0 0 0.9rem' }}>{p.signupSub}</p>
          {state === 'success' ? (
            <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.85rem', color: 'var(--accent-ink)' }}>{p.signupDone}</p>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" disabled={state === 'loading'}
                style={{ background: '#fff', border: '1px solid #111', color: '#111', fontFamily: 'var(--font-inter)', fontSize: '1rem', padding: '0.85rem 1rem', borderRadius: 0 }}
              />
              <label style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontFamily: 'var(--font-inter)', fontSize: '0.78rem', lineHeight: 1.45, opacity: 0.85 }}>
                <input type="checkbox" required style={{ marginTop: '0.2rem', flex: 'none' }} />
                <span>{p.signupConsent}</span>
              </label>
              <button type="submit" disabled={state === 'loading'} style={{ ...btn, cursor: 'pointer', opacity: state === 'loading' ? 0.5 : 1 }}>{state === 'loading' ? '…' : p.signupButton}</button>
              {state === 'error' && <p style={{ fontFamily: 'var(--font-inter)', fontSize: '0.8rem', margin: 0 }}>{p.signupError}</p>}
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
