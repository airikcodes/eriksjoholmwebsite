'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type en from '@/dictionaries/en.json';

/* The dictionaries' "ui" section (menu, buttons, aria-labels, booking sheet, cart ...) for client components.
   The locale layout fills it from dictionaries/<locale>.json; server components read t.ui directly. */
export type UIStrings = typeof en.ui;

const Ctx = createContext<UIStrings | null>(null);

export function UIProvider({ ui, children }: { ui: UIStrings; children: ReactNode }) {
  return <Ctx.Provider value={ui}>{children}</Ctx.Provider>;
}

export function useUI(): UIStrings {
  const v = useContext(Ctx);
  if (!v) throw new Error('useUI() needs the UIProvider from app/[locale]/layout.tsx');
  return v;
}

/** "Switch to {lang}" + { lang: "SV" } -> "Switch to SV" */
export function fmt(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}
