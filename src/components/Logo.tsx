export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="grid h-9 w-9 shrink-0 place-items-center">
        <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden="true">
          <defs>
            <linearGradient id="viLogoBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#viLogoBg)" />
          <path d="M32 13 L50 31 L42 48 L22 48 L14 31 Z" fill="#ffffff" />
          <line x1="32" y1="13" x2="32" y2="33" stroke="#1e3a8a" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="32" cy="34" r="4.5" fill="#2563eb" />
          <rect x="20" y="49" width="24" height="5" rx="2.5" fill="#93c5fd" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-heading text-[15px] font-bold tracking-tight text-slate-950">
            Vector<span className="text-blue-600">Icons</span>
          </span>
          <span className="mt-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            by CodeLove
          </span>
        </span>
      )}
    </span>
  );
}
