'use client';

import { useState } from 'react';

/** Small "Copy" button next to an e-mail address, for people whose mail app is not set up. */
export default function CopyEmail({ text, copy, copied }: { text: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy-email"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); } catch { /* older browsers: the address stays selectable */ }
        setDone(true);
        window.setTimeout(() => setDone(false), 1800);
      }}
    >
      {done ? copied : copy}
    </button>
  );
}
