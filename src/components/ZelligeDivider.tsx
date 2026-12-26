export function ZelligeDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-6xl items-center justify-center gap-4 px-4 sm:px-6 lg:px-8"
    >
      {/* Left gradient hairline (CSS scroll-driven scaleX from center with @supports fallback) */}
      <div className="zellige-divider-line h-px flex-1 origin-right bg-gradient-to-r from-transparent via-white/10 to-[#D4A373]/40" />

      {/* Centered 8-pointed Rub el Hizb geometric Zellige star */}
      <div className="zellige-divider-star flex h-7 w-7 items-center justify-center rounded-full border border-[#D4A373]/25 bg-[#0A111F]/90 shadow-[0_0_16px_rgba(212,163,115,0.12)]">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="6.2"
            y="6.2"
            width="11.6"
            height="11.6"
            stroke="#D4A373"
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          <rect
            x="6.2"
            y="6.2"
            width="11.6"
            height="11.6"
            transform="rotate(45 12 12)"
            stroke="#22D3EE"
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          <circle cx="12" cy="12" r="1.6" fill="#D4A373" fillOpacity="0.9" />
        </svg>
      </div>

      {/* Right gradient hairline */}
      <div className="zellige-divider-line h-px flex-1 origin-left bg-gradient-to-l from-transparent via-white/10 to-[#D4A373]/40" />
    </div>
  );
}
