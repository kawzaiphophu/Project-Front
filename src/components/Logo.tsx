/** The "K" mark. Inline SVG so it stays sharp at every size and needs no request. */
export function Logo({ size, className }: { size: number; className?: string }) {
  return (
    <svg className={`k-logo ${className ?? ""}`} width={size} height={size} viewBox="0 0 64 64" aria-hidden focusable="false">
      <rect width="64" height="64" rx="15" fill="#111113" />
      <rect className="k-edge" x="0.5" y="0.5" width="63" height="63" rx="14.5" fill="none" strokeWidth="1" />
      <g transform="translate(-1 0)">
        <path d="M17 15h8v34h-8z" fill="#fff" />
        <path d="M28 31.5 40 15h9L37 31.5z" fill="#fff" />
        <path d="M28 35h9l12 14h-9z" fill="#2d5bff" />
      </g>
    </svg>
  );
}
