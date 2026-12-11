'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LOCALES, DEFAULT_LOCALE } from '@/lib/locales';
import { VIEW_LABELS } from '@/components/AlbumAccordion';

/**
 * Small square language box for inner pages (bio, tour, contact, news, shop ...), bottom centre, same look as the
 * view box on the landing page. Hidden on the landing page itself, where the view box carries the language picker.
 */
export default function InnerLangBox() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const isLanding = pathname === '/' || LOCALES.some(({ code }) => pathname === `/${code}`);
  const [listenOn, setListenOn] = useState(false);
  useEffect(() => {
    if (!isLanding) { setListenOn(false); return; }
    const t = () => { const el = document.getElementById('listen'); if (!el) { setListenOn(false); return; } const r = el.getBoundingClientRect(); setListenOn(r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.3); };
    t(); const id = window.setInterval(t, 250); window.addEventListener('scroll', t, { passive: true });
    return () => { window.clearInterval(id); window.removeEventListener('scroll', t); };
  }, [isLanding]);
  const cur = LOCALES.find(({ code }) => pathname === `/${code}` || pathname.startsWith(`/${code}/`))?.code ?? DEFAULT_LOCALE;

  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => { if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', off);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', off); document.removeEventListener('keydown', esc); };
  }, [open]);

  function switchLocale(next: string) {
    setOpen(false);
    if (next === cur) return;
    const base = cur === pathname.split('/')[1] ? (pathname.slice(cur.length + 1) || '/') : pathname;
    const target = next === DEFAULT_LOCALE ? base : `/${next}${base === '/' ? '' : base}`;
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=${365 * 24 * 60 * 60}; SameSite=Lax`;
    document.documentElement.lang = next;   // the root layout does not re-render on client navigation
    router.push(target);
  }

  // the landing page (/ or /xx): the view box carries the language picker on Songs and Info; on Concerts and Storytelling
  // this box takes over (only while the tab section is on screen), so the bar and the music button are always there

  return (
    <div ref={rootRef} className={isLanding ? 'lang-box lang-box-home' : 'lang-box'} data-show={isLanding ? (listenOn ? 'true' : 'false') : undefined}>
      <style>{`
.lang-box{display:flex;align-items:center;position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:60;padding:15px 20px;background:#fff;border-radius:0;box-shadow:0 0 0 1px rgba(0,0,0,.3),0 2px 10px rgba(0,0,0,.06)}
html[data-home] .lang-box{bottom:4.9rem}   /* same height as the view box on the landing page */
.lang-box-home{display:none;gap:20px}.lang-box-home button{color:rgba(0,0,0,.3)}.lang-box-home button:hover{color:rgba(0,0,0,.6)}.lang-box-home .lbh-sep{width:1px;align-self:stretch;background:rgba(0,0,0,.15)}.lang-box-home .lang-box-list{left:-20px;transform:none;bottom:calc(100% + 26px)}.lang-box-home .lbh-lang{position:relative;display:flex;align-items:center}.lang-box-home .lang-box-list button{color:rgba(0,0,0,.3)}.lang-box-home .lang-box-list button[aria-current="true"]{color:#000}html[data-home]:not([data-ss-tab="songs"]):not([data-ss-tab="info"]) .lang-box-home[data-show="true"]{display:flex}
.lang-box button{all:unset;cursor:pointer;font:500 12px/1 var(--font-inter),"Helvetica Neue",Helvetica,Arial,sans-serif;letter-spacing:.32px;text-transform:uppercase;color:rgba(0,0,0,.45);transition:color .2s}
.lang-box button:hover{color:#000}
.lang-box button:focus-visible{outline:1px solid #000;outline-offset:4px}
.lang-box-list{position:absolute;bottom:calc(100% + 12px);left:0;display:grid;grid-template-columns:repeat(2,auto);gap:12px 22px;padding:16px 20px;background:#fff;border-radius:0;box-shadow:0 0 0 1px rgba(0,0,0,.3),0 2px 10px rgba(0,0,0,.06)}
.lang-box-list button[aria-current="true"]{color:#000}
@media (max-width:700px){.lang-box{left:max(1.5rem,env(safe-area-inset-left,0px));transform:none;bottom:max(1.5rem,calc(env(safe-area-inset-bottom,0px) + .75rem));padding:0 16px;height:44px}.lang-box-list{left:0 !important;right:auto !important;transform:none !important;max-width:calc(100vw - 3rem);box-sizing:border-box;gap:12px 18px;padding:14px 16px}}
@media (max-width:640px){.lang-box-home{padding-left:14px;gap:12px;box-sizing:border-box;max-width:calc(100vw - 2rem)}.lang-box-home button{font-size:11px;letter-spacing:.2px;white-space:nowrap}.lang-box-home .lang-box-list{left:-14px !important}}
`}</style>
      <div className={isLanding ? 'lbh-lang' : undefined} style={isLanding ? undefined : { display: 'contents' }}>
        <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label="Language" onClick={() => setOpen((o) => !o)}>{cur} ▾</button>
        {open && (
          <div className="lang-box-list" role="listbox" aria-label="Language">
            {LOCALES.map(({ code, name }) => (
              <button key={code} type="button" role="option" lang={code} aria-selected={code === cur} aria-current={code === cur ? 'true' : undefined} onClick={() => switchLocale(code)}>{name}</button>
            ))}
          </div>
        )}
      </div>
      {isLanding && (<>
        <span className="lbh-sep" aria-hidden="true" />
        {(['list', 'spectrum', 'timeline'] as const).map((v) => (
          <button key={v} type="button" aria-pressed={false} onClick={() => window.dispatchEvent(new CustomEvent('ss-view', { detail: { view: v } }))}>{VIEW_LABELS[cur]?.[v] ?? v}</button>
        ))}
      </>)}
    </div>
  );
}
