'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Remembers the page the visitor was on before this one, so back links
// (e.g. on a song page) can return to the landing page when that's where they came from.
export default function NavTracker() {
  const pathname = usePathname() || '/';
  useEffect(() => {
    try {
      const cur = sessionStorage.getItem('navCur');
      if (cur && cur !== pathname) sessionStorage.setItem('navPrev', cur);
      sessionStorage.setItem('navCur', pathname);
    } catch {}
  }, [pathname]);
  return null;
}
