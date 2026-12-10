'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import { LOCALES, DEFAULT_LOCALE } from '@/lib/locales';

function currentLocale(pathname: string): string {
  for (const { code } of LOCALES) {
    if (pathname === `/${code}` || pathname.startsWith(`/${code}/`)) return code;
  }
  return DEFAULT_LOCALE;
}

/**
 * Language selector for the homepage hero. A single button (current language) opens a
 * small dropdown listing every language on click — same switching logic as the one in
 * the menu (cookie + locale-prefixed route), just collapsed so it doesn't take up a full
 * row of the hero by default.
 */
export default function HeroLanguages() {
  const pathname = usePathname();
  const router   = useRouter();
  const current  = currentLocale(pathname);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMounted(true); }, []);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function switchLocale(next: string) {
    setOpen(false);
    if (next === current) return;
    // strip any locale prefix, also an explicit /en/ (the default locale can be typed in the URL): /en/concerts -> /concerts, never /de/en/concerts
    const base = current === pathname.split('/')[1] ? (pathname.slice(current.length + 1) || '/') : pathname;
    const target = next === DEFAULT_LOCALE ? base : `/${next}${base === '/' ? '' : base}`;
    // eslint-disable-next-line react-hooks/immutability
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    document.documentElement.lang = next;   // the root layout does not re-render on client navigation
    router.push(target);
  }

  const currentName = LOCALES.find((l) => l.code === current)?.name ?? current;

  if (!mounted) return null;
  // Portalled to <body>: the hero copy is animated (transform), which would turn position:fixed into position-in-hero.
  return createPortal(
    <div ref={rootRef} className="hero-lang-corner">
      <style>{`html[data-ui-hidden]:not([data-index-open]) .hero-lang-corner{opacity:0 !important;visibility:hidden;pointer-events:none}html[data-index-open] .hero-lang-corner{display:block !important}html[data-index-open] .hero-lang-corner .hero-lang{color:rgba(30,26,22,.8) !important;text-shadow:none !important}html[data-index-open] .hero-lang-corner .hero-lang:hover{color:#000 !important}`}</style>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${currentName}. Press to change.`}
        className="hero-lang"
        style={{
          display:        'inline-flex',
          alignItems:     'center',
          gap:            '0.45rem',
          background:     'none',
          border:         'none',
          borderRadius:   0,
          cursor:         'pointer',
          fontFamily:     'var(--font-inter)',
          fontSize:       '0.75rem',
          letterSpacing:  '0.2em',
          textTransform:  'uppercase',
          padding:        '0 0.7rem',
          height:         '44px',
          lineHeight:     1,
          color:          'rgba(241,234,223,0.85)',
          textShadow:     '0 1px 10px rgba(0,0,0,0.8)',
        }}
      >
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5c2.6 2.8 4 6 4 9.5s-1.4 6.700-4 9.500c-2.600-2.800-4-6-4-9.500s1.400-6.700 4-9.500z" /></svg>
        {current}
        <span
          aria-hidden="true"
          style={{
            display:        'inline-block',
            transform:      open ? 'rotate(180deg)' : 'none',
            transition:     'transform 150ms ease',
            fontSize:       '0.75rem',
            lineHeight:     1,
          }}
        >
          ▾
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Language"
          style={{
            position:      'absolute',
            top:            'calc(100% + 0.4rem)',
            left:           0,
            display:        'grid',
            gridTemplateColumns: 'repeat(2, auto)',
            gap:            '0.2rem 1.5rem',
            padding:        '0.9rem 1.25rem',
            borderRadius:   '1rem',
            background:     'rgba(20,16,12,0.92)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            boxShadow:      '0 12px 32px rgba(0,0,0,0.35)',
            zIndex:         20,
          }}
        >
          {LOCALES.map(({ code, name }) => {
            const active = code === current;
            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => switchLocale(code)}
                lang={code}
                style={{
                  background:          'none',
                  border:              'none',
                  cursor:              active ? 'default' : 'pointer',
                  textAlign:           'left',
                  whiteSpace:          'nowrap',
                  fontFamily:          'var(--font-inter)',
                  fontSize:            '0.75rem',
                  letterSpacing:       '0.06em',
                  padding:             '0.35rem 0.2rem',
                  lineHeight:          1.4,
                  color:               active ? '#F3EDE3' : 'rgba(243,237,227,0.72)',
                  textDecoration:      active ? 'underline' : 'none',
                  textDecorationColor: '#C8922A',
                  textUnderlineOffset: '4px',
                  transition:          'color 150ms ease',
                }}
              >
                {name}
              </button>
            );
          })}
        </div>
      )}
    </div>,
    document.body,
  );
}
