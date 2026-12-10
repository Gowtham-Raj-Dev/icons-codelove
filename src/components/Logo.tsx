export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-900 shadow-xs ring-1 ring-slate-900/10">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
          <rect
            x="10"
            y="10"
            width="44"
            height="44"
            rx="10"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity="0.7"
          />
          <path d="M18 44 C18 28, 30 18, 46 18" fill="none" stroke="#ffffff" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="18" y1="20" x2="44" y2="20" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="13" y="39" width="9" height="9" rx="2.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
          <rect x="41" y="13" width="9" height="9" rx="2.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-bold tracking-tight text-slate-900">
            Vector<span className="text-blue-600">Icons</span>
          </span>
          <span className="mt-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-slate-400">
            by CodeLove
          </span>
        </span>
      )}
    </span>
  );
}
