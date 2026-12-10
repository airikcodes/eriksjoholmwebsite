'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LOCALE_CODES, DEFAULT_LOCALE } from '@/lib/locales';
import { HERO_INNER_RE } from '@/lib/hero-routes';

interface BackNavProps {
  href?: string;
  label?: string;
  /** always go to `href` with `label` (concert pages: back to the concerts page, not the landing page) */
  fixed?: boolean;
}

export default function BackNav({ href = '/', label = 'Erik Sjøholm', fixed = false }: BackNavProps) {
  const pathname = usePathname() || '/';
  const seg = pathname.split('/')[1];
  const loc = (LOCALE_CODES as readonly string[]).includes(seg) ? seg : DEFAULT_LOCALE;
  const [fromHome, setFromHome] = useState(false);
  useEffect(() => {
    try {
      const cur = sessionStorage.getItem('navCur');
      const prev = cur && cur !== pathname ? cur : sessionStorage.getItem('navPrev');
      if (prev && (LOCALE_CODES as readonly string[]).some((c) => prev === `/${c}` || prev === `/${c}/`)) setFromHome(true);
      else if (prev === '/') setFromHome(true);
    } catch {}
  }, [pathname]);
  // pages that wear the landing shell (hero + tab bar) have no back link: the bar is the way back (Erik, 2026-12-10)
  if (HERO_INNER_RE.test(pathname)) return null;
  const goHome = fromHome && !fixed && href !== '/';
  const dest = goHome ? '/' : href;
  const shown = goHome ? 'Erik Sjøholm' : label;
  const target = loc === DEFAULT_LOCALE ? dest : `/${loc}${dest === '/' ? '' : dest}`;
  return (
    <div style={{ marginBottom: '3.5rem' }}>
      <Link
        href={target}
        className="back-nav hover:text-[color:var(--accent-ink)] transition-colors duration-200"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.75rem',
          textDecoration: 'none',
          color: 'var(--color-ink-body)',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: '1.5rem',
            height: '1px',
            background: 'currentColor',
            flexShrink: 0,
          }}
        />
        <span
          className="font-[family-name:var(--font-cormorant)] font-light"
          style={{ fontSize: '0.85rem', letterSpacing: '0.2em' }}
        >
          {shown}
        </span>
      </Link>
    </div>
  );
}
