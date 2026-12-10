'use client';

import { useState } from 'react';

interface Props {
  subscribeLabel?: string;
  successMsg?: string;
  errorMsg?: string;
  consent?: string;   // one required consent checkbox
}

export default function BeehiivForm({
  subscribeLabel = 'Subscribe',
  successMsg = "You're in. Watch for the first letter.",
  errorMsg = 'Something went wrong — try again or write to erik@eriksjoholm.com.',
  consent,
}: Props) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState('loading');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setState('success');
        setEmail('');
      } else {
        setState('error');
      }
    } catch {
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <p style={{
        fontFamily: 'var(--font-inter)',
        fontSize: '0.8rem',
        color: 'var(--accent-ink)',
        letterSpacing: '0.05em',
      }}>
        {successMsg}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'stretch' }}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        required
        disabled={state === 'loading'}
        style={{
          flex: '1 1 220px',
          minWidth: 0,
          background: '#fff',
          border: '1px solid #111',
          color: '#111',
          fontFamily: 'var(--font-inter)',
          fontSize: '1rem',   // 16px: iOS Safari zooms the page on focus below that
          padding: '0.85rem 1.1rem',
          outline: 'none',
          borderRadius: 0,
        }}
      />
      <button
        type="submit"
        disabled={state === 'loading'}
        style={{
          background: 'transparent',
          border: '1px solid #111',
          color: '#111',
          fontFamily: 'var(--font-inter)',
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          padding: '0.85rem 1.6rem',
          cursor: state === 'loading' ? 'not-allowed' : 'pointer',
          opacity: state === 'loading' ? 0.5 : 1,
          transition: 'border-color 0.2s, color 0.2s',
          borderRadius: 0,
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={(e) => {
          if (state !== 'loading') {
            (e.currentTarget as HTMLButtonElement).style.background = '#111';
            (e.currentTarget as HTMLButtonElement).style.color = '#fff';
          }
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
          (e.currentTarget as HTMLButtonElement).style.color = '#111';
        }}
      >
        {state === 'loading' ? '…' : subscribeLabel}
      </button>
      {consent && (
        <div style={{ flex: '1 0 100%', display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '0.35rem' }}>
          {[consent].map((label) => (
            <label key={label} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontFamily: 'var(--font-inter)', fontSize: '0.8rem', lineHeight: 1.5, color: '#111', cursor: 'pointer' }}>
              <input type="checkbox" required disabled={state === 'loading'} style={{ marginTop: '0.2rem', flex: 'none', width: '1rem', height: '1rem', accentColor: '#111' }} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      )}

      {state === 'error' && (
        <p style={{
          width: '100%',
          fontFamily: 'var(--font-inter)',
          fontSize: '0.85rem',
          color: 'var(--color-ink-body)',
          marginTop: '0.5rem',
        }}>
          {errorMsg}
        </p>
      )}
    </form>
  );
}
