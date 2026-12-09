export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden>
        <rect width="32" height="32" fill="#f26b1d" />
        <path d="M7 24V8l9 9 9-9v16" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="miter" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display text-[19px] font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
          MOKALIKI
        </span>
        <span className={`mt-1 block font-mono text-[8.5px] uppercase tracking-[0.22em] ${light ? "text-steel-300" : "text-steel-600"}`}>
          Maintenance · Engineering
        </span>
      </span>
    </span>
  );
}
