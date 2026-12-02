export function NovaLogo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#"
      className={`group flex items-center gap-2.5 ${className}`}
      aria-label="NOVA home"
    >
      <span className="relative flex h-8 w-8 items-center justify-center">
        <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-nova-electric-2 to-nova-deep-3 opacity-90 transition-opacity group-hover:opacity-100" />
        <svg
          viewBox="0 0 24 24"
          className="relative h-[18px] w-[18px] text-white"
          fill="none"
          aria-hidden
        >
          <path
            d="M4 17V7l6.5 10M14 7v10M20 7v10"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      </span>
      <span className="text-[15px] font-semibold tracking-[0.2em] text-white">
        NOVA
      </span>
    </a>
  );
}