'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { LOCALE_CODES as LOCALES, DEFAULT_LOCALE } from '@/lib/locales';

const SUBTITLES: Record<string, string> = {
  '/about':        'the story so far',
  '/songs':        'the song catalog',
  '/stories':      'storytelling concerts',
  '/live':         'shows and dates',
  '/notes':        'journal entries',
  '/shop':         'merch and prints',
  '/contact':      'get in touch',
  '/audio-player': 'hear a track',
};

// Ordered list of nav paths — defines the 01-07 folio numbering
const NAV_PATHS = ['/about', '/songs', '/stories', '/live', '/notes', '/shop', '/contact'];

function getLocale(pathname: string): string {
  for (const l of LOCALES) {
    if (pathname === `/${l}` || pathname.startsWith(`/${l}/`)) return l;
  }
  return DEFAULT_LOCALE;
}

// Strip locale prefix to get a bare path, e.g. /sv/works/lycka → /works/lycka
function barePath(pathname: string): string {
  for (const l of LOCALES) {
    if (pathname === `/${l}`) return '/';
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname;
}

// Return 1-based index into NAV_PATHS, or null for homepage / unlisted pages
function pageNumber(pathname: string): number | null {
  const bare = barePath(pathname);
  if (bare === '/works' || bare.startsWith('/works/')) return NAV_PATHS.indexOf('/songs') + 1;   // release pages sit under Songs
  for (let i = 0; i < NAV_PATHS.length; i++) {
    if (bare === NAV_PATHS[i] || bare.startsWith(`${NAV_PATHS[i]}/`)) return i + 1;
  }
  return null;
}

const HOME_LABELS: Record<string, string> = {
  en: 'Home', sv: 'Hem', de: 'Startseite', fi: 'Etusivu', pt: 'In\u00edcio', it: 'Home', fr: 'Accueil', es: 'Inicio',
};

interface NavSection { label: string; anchor: string; }
interface NavItem    { label: string; href: string; sections?: NavSection[]; }

export default function TopBar({ navItems }: { navItems: NavItem[] }) {
  const pathname  = usePathname();
  const router    = useRouter();
  const current   = getLocale(pathname);
  const folio     = pageNumber(pathname);
  const homeHref  = current === DEFAULT_LOCALE ? '/' : `/${current}`;

  const [open, setOpen]             = useState(false);
  const [hoveredEntry, setHovered]  = useState<number | null>(null);
  const [menuHover, setMenuHover]   = useState(false);
  const [langOpen, setLangOpen]     = useState(false);
  const [pastHero, setPastHero]     = useState(false);
  const [hideBtn, setHideBtn]       = useState(false);   // phones, past the hero: hide the hamburger while scrolling down so it never sits over fields   // home only: the page has scrolled below the video hero (white sections)
  const isHome = barePath(pathname) === '/';
  const [expanded, setExpanded]     = useState<Set<number>>(new Set<number>());
  const toggleRef     = useRef<HTMLButtonElement>(null);
  const overlayRef    = useRef<HTMLDivElement>(null);
  const langExpandRef = useRef<HTMLDivElement>(null);

  // On the home page the hamburger sits over the dark video hero first, then over white sections: switch ink.
  useEffect(() => {
    if (!isHome) return;
    let lastY = window.scrollY;
    let acc = 0;   // scroll distance in the current direction (smooth scrolling reports small steps)
    const onScroll = () => {
      const y = window.scrollY;
      const past = y > window.innerHeight - 40;
      setPastHero(past);
      document.documentElement.toggleAttribute('data-past-hero', y > window.innerHeight * 0.92);   // lets CSS drop hero-only effects below the video
      const narrow = window.innerWidth <= 640;
      const dy = y - lastY;
      acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy;
      if (!past || !narrow) setHideBtn(false);
      else if (acc > 40) setHideBtn(true);
      else if (acc < -20) setHideBtn(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); document.documentElement.removeAttribute('data-past-hero'); };
  }, [isHome]);

  // Close on Escape; trap Tab focus inside the overlay
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key === 'Tab' && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        );
        const first = focusable[0];
        const last  = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
        }
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Lock body scroll; focus first link when overlay opens
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      requestAnimationFrame(() => {
        overlayRef.current?.querySelector<HTMLElement>('a[href], button')?.focus();
      });
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Focus first locale button when lang picker expands
  useEffect(() => {
    if (langOpen) {
      requestAnimationFrame(() => {
        langExpandRef.current?.querySelector<HTMLElement>('button')?.focus();
      });
    }
  }, [langOpen]);

  // goHome: when the menu was opened on an inner page, closing it (X / Escape) lands on the home page.
  // Link clicks and language switches pass false so they keep their own destination.
  function close(goHome = !isHome) {
    if (goHome) router.push(homeHref);
    setOpen(false);
    setHovered(null);
    setLangOpen(false);
    setExpanded(new Set<number>());
    toggleRef.current?.focus();
  }

  function toggleOverlay() {
    setOpen((o) => {
      const next = !o;
      if (!next) {
        setLangOpen(false);
        setExpanded(new Set<number>());
      }
      return next;
    });
  }

  function toggleExpand(i: number) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(i)) { next.delete(i); } else { next.add(i); }
      return next;
    });
  }

  function switchLocale(next: string) {
    let base = pathname;
    if (current !== DEFAULT_LOCALE) {
      base = pathname.slice(current.length + 1) || '/';
    }
    const target =
      next === DEFAULT_LOCALE ? base : `/${next}${base === '/' ? '' : base}`;
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    if (target === pathname) { router.refresh(); } else { router.push(target); }
    close(false);
  }

  return (
    <>
      {/* ── Home mark: inner pages only, upper left ─────────────────────── */}
      {!isHome && (
        <>
          <style>{`
            .topbar-mark { transition: color 220ms ease, opacity 220ms ease, border-color 220ms ease; }
            .topbar-mark:hover, .topbar-mark:focus-visible { color: var(--accent-ink); border-color: var(--accent-ink); }
            .topbar-mark:focus-visible { outline: 2px solid rgba(200,146,42,0.6); outline-offset: 4px; }
          `}</style>
          <Link
            href={homeHref}
            aria-label="Home"
            title="Home"
            className="topbar-mark font-[family-name:var(--font-cormorant)] font-normal"
            tabIndex={open ? -1 : 0}
            style={{
              position:       'fixed',
              top:            'max(1.5rem, calc(env(safe-area-inset-top, 0px) + 0.75rem))',
              left:           'max(1.5rem, env(safe-area-inset-left, 0px))',
              zIndex:         60,
              width:          '44px',
              height:         '44px',
              display:        'inline-flex',
              alignItems:     'center',
              justifyContent: 'center',
              paddingLeft:    '0.12em',
              background:     'rgba(var(--page-rgb),0.94)',
              border:         '1px solid rgba(var(--meta-rgb),0.35)',
              borderRadius:   'var(--radius-s)',
              fontSize:       '0.95rem',
              letterSpacing:  '0.12em',
              color:          'var(--color-ink-primary)',
              textDecoration: 'none',
              opacity:        open ? 0 : 1,
              pointerEvents:  open ? 'none' : undefined,
            }}
          >
            ES
          </Link>
        </>
      )}

      {/* ── Toggle + folio ──────────────────────────────────────────────── */}
      <div style={{
        position:    'fixed',
        top:         'max(1.5rem, calc(env(safe-area-inset-top, 0px) + 0.75rem))',
        right:       'max(1.5rem, env(safe-area-inset-right, 0px))',
        zIndex:      60,
        display:     'flex',
        alignItems:  'center',
        gap:         '1.25rem',
      }}>

        {/* Folio — page number in the index, e.g. "03 / 06". Hidden on
            the overlay is open and on pages outside the six nav entries. */}
        {folio !== null && (
          <span
            aria-hidden="true"
            className="topbar-folio font-[family-name:var(--font-cormorant)] font-normal"
            style={{
              fontSize:      '0.75rem',
              letterSpacing: '0.08em',
              color:         'rgba(var(--ink-rgb),0.3)',
              lineHeight:    1,
              userSelect:    'none',
              opacity:       open ? 0 : 1,
              transition:    'opacity 200ms ease',
            }}
          >
            {String(folio).padStart(2, '0')} / {String(NAV_PATHS.length).padStart(2, '0')}
          </span>
        )}

        {/* Menu toggle: three thin lines that morph into an X */}
        <button
          ref={toggleRef}
          className="menu-toggle-btn hamburger"
          onClick={() => (open ? close() : toggleOverlay())}
          aria-label={open ? 'Close menu' : 'Menu'}
          aria-expanded={open}
          aria-controls="nav-overlay"
          data-open={open ? "true" : "false"}
          data-inner={isHome ? "false" : "true"}
          data-past={isHome && pastHero ? 'true' : 'false'}
          data-hidden={hideBtn && !open ? 'true' : 'false'}
          style={{
            color: open ? 'rgba(var(--fg-rgb),0.92)' : isHome ? (pastHero ? '#1C1A17' : '#F1EADF') : 'var(--color-ink-primary)',
          }}
        >
          <span className="hb-line hb-1" aria-hidden="true" />
          <span className="hb-line hb-2" aria-hidden="true" />
          <span className="hb-line hb-3" aria-hidden="true" />
        </button>

      </div>

      {/* ── Overlay ─────────────────────────────────────────────────────── */}
      <div
        id="nav-overlay"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        style={{
          position:             'fixed',
          inset:                0,
          zIndex:               55,
          background:           'rgba(var(--page-rgb),0.97)',
          backdropFilter:       'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
          overflowY:            'auto',
          display:              'flex',
          flexDirection:        'column',
          justifyContent:       'center',
          alignItems:           'center',
          padding:              'clamp(4rem, 8vh, 5rem) clamp(2.5rem, 8vw, 5rem)',
          opacity:              open ? 1 : 0,
          pointerEvents:        open ? 'auto' : 'none',
          transition:           'opacity 220ms ease',
        }}
      >
        <div style={{ width: '100%', maxWidth: '620px' }}>

          {/* ── INDEX kicker ──────────────────────────────────────────────── */}
          <p style={{
            fontFamily:    'var(--font-inter)',
            fontSize:      '0.7rem',
            letterSpacing: '0.42em',
            textTransform: 'uppercase',
            color:         'var(--color-ink-meta)',
            marginTop:     '3rem',
            marginBottom:  '2rem',
            userSelect:    'none',
          }}>
            Index
          </p>

          {/* ── Nav entries ───────────────────────────────────────────────── */}
          <nav aria-label="Main navigation">
            {/* Top hairline */}
            <div style={{ height: '1px', background: 'rgba(var(--fg-rgb),0.07)' }} />

            {navItems.map((item, i) => {
              const hot   = hoveredEntry === i;
              const isExp = expanded.has(i);
              return (
                <div
                  key={item.href}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Title row: Link + optional expand toggle side-by-side */}
                  <div style={{ display: 'flex', alignItems: 'stretch' }}>
                    <Link
                      href={item.href}
                      onClick={() => close(false)}
                      tabIndex={open ? 0 : -1}
                      style={{
                        flex:           1,
                        display:        'block',
                        textDecoration: 'none',
                        padding:        'clamp(0.85rem, 2vh, 1.15rem) 0',
                        outline:        'none',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-end', width: '100%' }}>
                        <span
                          className="font-[family-name:var(--font-cormorant)] font-normal"
                          style={{
                            fontSize:      'clamp(1.4rem, 3vw, 2rem)',
                            letterSpacing: '0.02em',
                            color:         hot ? 'var(--color-ink-primary)' : 'rgba(var(--ink-rgb),0.78)',
                            lineHeight:    1.15,
                            transition:    'color 150ms ease',
                            flexShrink:    0,
                          }}
                        >
                          {item.label}
                        </span>

                        <span style={{
                          flex:         1,
                          display:      'block',
                          borderBottom: `1px dotted ${hot ? 'rgba(200,146,42,0.4)' : 'rgba(var(--muted-rgb),0.2)'}`,
                          margin:       '0 0.85rem 0.3em',
                          transition:   'border-color 150ms ease',
                        }} />

                        <span style={{
                          fontFamily:    'var(--font-inter)',
                          fontSize:      '0.72rem',
                          letterSpacing: '0.1em',
                          color:         hot ? 'rgba(200,146,42,0.75)' : 'rgba(var(--muted-rgb),0.3)',
                          lineHeight:    1,
                          paddingBottom: '0.15em',
                          flexShrink:    0,
                          transition:    'color 150ms ease',
                        }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <p style={{
                        fontFamily:    'var(--font-inter)',
                        fontSize:      '0.67rem',
                        fontStyle:     'italic',
                        letterSpacing: '0.01em',
                        color:         hot ? 'rgba(var(--muted-rgb),0.8)' : 'rgba(var(--muted-rgb),0.38)',
                        marginTop:     '0.3rem',
                        transition:    'color 150ms ease',
                      }}>
                        {SUBTITLES[item.href] ?? ''}
                      </p>
                    </Link>

                    {/* Section expand toggle — only for entries with defined sections */}
                    {item.sections && (
                      <button
                        onClick={() => toggleExpand(i)}
                        tabIndex={open ? 0 : -1}
                        aria-expanded={isExp}
                        aria-controls={`nav-secs-${i}`}
                        className="nav-sec-toggle"
                        aria-label={`${isExp ? 'Hide' : 'Show'} sections for ${item.label}`}
                        style={{
                          background:  'none',
                          border:      'none',
                          cursor:      'pointer',
                          padding:     '0 0.2rem 0 0.75rem',
                          alignSelf:   'center',
                          color:       hot ? 'rgba(var(--muted-rgb),0.6)' : 'rgba(var(--muted-rgb),0.28)',
                          lineHeight:  1,
                          transition:  'color 150ms ease',
                          flexShrink:  0,
                        }}
                      >
                        <span
                          aria-hidden="true"
                          style={{
                            display:    'inline-block',
                            fontSize:   '0.65rem',
                            transition: 'transform 220ms cubic-bezier(0.4,0,0.2,1)',
                            transform:  isExp ? 'rotate(180deg)' : 'rotate(0deg)',
                          }}
                        >
                          ∨
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Sub-entries (section links) */}
                  {item.sections && isExp && (
                    <div
                      id={`nav-secs-${i}`}
                      style={{ paddingBottom: '0.6rem' }}
                    >
                      {item.sections.map((s) => (
                        <Link
                          key={s.anchor}
                          href={`${item.href}#${s.anchor}`}
                          onClick={() => close(false)}
                          tabIndex={open ? 0 : -1}
                          className="group"
                          style={{
                            display:        'flex',
                            alignItems:     'flex-end',
                            padding:        '0.3rem 0',
                            textDecoration: 'none',
                            outline:        'none',
                          }}
                        >
                          {/* Indent */}
                          <span style={{ width: '1.75rem', flexShrink: 0 }} />
                          <span
                            className="font-[family-name:var(--font-cormorant)] font-normal group-hover:text-[color:rgba(var(--ink-rgb),0.8)] transition-colors duration-150"
                            style={{
                              fontSize:      'clamp(0.85rem, 2vw, 1.15rem)',
                              letterSpacing: '0.02em',
                              color:         'rgba(var(--ink-rgb),0.35)',
                              lineHeight:    1.15,
                              flexShrink:    0,
                            }}
                          >
                            {s.label}
                          </span>
                          <span style={{
                            flex:         1,
                            display:      'block',
                            borderBottom: '1px dotted rgba(var(--meta-rgb),0.14)',
                            margin:       '0 0.65rem 0.25em',
                          }} />
                        </Link>
                      ))}
                    </div>
                  )}

                  <div style={{ height: '1px', background: 'rgba(var(--fg-rgb),0.07)' }} />
                </div>
              );
            })}
          </nav>

          {/* ── Footer row ────────────────────────────────────────────────── */}
          <div style={{
            display:        'flex',
            justifyContent: 'flex-end',
            alignItems:     'center',
            flexWrap:       'wrap',
            gap:            '0.75rem 1.5rem',
            paddingTop:     '1.5rem',
          }}>
            {/* Compact locale switcher — shows current language; expands to all on click */}
            {langOpen ? (
              <div
                ref={langExpandRef}
                role="group"
                aria-label="Language selector"
                style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', alignItems: 'center' }}
              >
                {LOCALES.map((l) => (
                  <button
                    key={l}
                    onClick={() => switchLocale(l)}
                    aria-label={`Switch to ${l.toUpperCase()}`}
                    aria-current={l === current ? 'true' : undefined}
                    tabIndex={open ? 0 : -1}
                    style={{
                      background:          'none',
                      border:              'none',
                      cursor:              'pointer',
                      color:               l === current ? 'rgba(var(--fg-rgb),0.85)' : 'rgba(var(--muted-rgb),0.35)',
                      fontFamily:          'var(--font-inter)',
                      fontSize:            '0.58rem',
                      letterSpacing:       '0.18em',
                      textTransform:       'uppercase',
                      padding:             '0.25rem 0.2rem',
                      lineHeight:          1,
                      textDecoration:      l === current ? 'underline' : 'none',
                      textUnderlineOffset: '3px',
                      transition:          'color 150ms ease',
                    }}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
                <button
                  onClick={() => setLangOpen(false)}
                  tabIndex={open ? 0 : -1}
                  aria-label="Close language picker"
                  style={{
                    background: 'none',
                    border:     'none',
                    cursor:     'pointer',
                    color:      'rgba(var(--muted-rgb),0.35)',
                    fontSize:   '0.9rem',
                    lineHeight: 1,
                    padding:    '0.25rem 0.3rem',
                    transition: 'color 150ms ease',
                  }}
                >
                  ×
                </button>
              </div>
            ) : (
              <button
                onClick={() => setLangOpen(true)}
                tabIndex={open ? 0 : -1}
                aria-label={`Language: ${current.toUpperCase()}. Press to change.`}
                aria-expanded={langOpen}
                aria-haspopup="true"
                style={{
                  background:    'none',
                  border:        'none',
                  cursor:        'pointer',
                  color:         'rgba(var(--fg-rgb),0.85)',
                  fontFamily:    'var(--font-inter)',
                  fontSize:      '0.58rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  padding:       '0.25rem 0',
                  lineHeight:    1,
                  display:       'flex',
                  alignItems:    'center',
                  gap:           '0.3rem',
                  transition:    'color 150ms ease',
                }}
              >
                {current.toUpperCase()}
                <span aria-hidden="true" style={{ fontSize: '0.7rem', opacity: 0.4, lineHeight: 1 }}>›</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </>
  );
}
