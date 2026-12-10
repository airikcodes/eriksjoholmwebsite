'use client';

/* Opens the index overlay (the menu) from anywhere on the page: TopBar listens for the "open-index" event. */
export default function OpenIndexButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="next-opt"
      onClick={() => window.dispatchEvent(new Event('open-index'))}
    >
      <span className="next-page-name font-[family-name:var(--font-cormorant)]">{label}</span>
      <span className="next-page-line" aria-hidden="true" />
    </button>
  );
}
