/**
 * The extinguisher from the logo, cropped to its own viewBox so it stays readable at small sizes.
 * Same shapes and colours as brand-logo.tsx; only the hose is dropped.
 */
export function ExtinguisherMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="946 26 84 174" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="em-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f0b12" />
          <stop offset=".3" stopColor="#e8242d" />
          <stop offset=".42" stopColor="#ff5b52" />
          <stop offset=".7" stopColor="#d4141c" />
          <stop offset="1" stopColor="#76060d" />
        </linearGradient>
      </defs>
      <rect
        x="960"
        y="72"
        width="64"
        height="124"
        rx="19"
        fill="url(#em-body)"
        stroke="#0a0a0a"
        strokeWidth="3"
      />
      <rect x="960" y="180" width="64" height="16" rx="8" fill="#14191d" />
      <path d="M971 86c3-8 10-11 17-11v30c-8 0-14 2-17 8z" fill="#fff" opacity=".22" />
      <rect
        x="974"
        y="116"
        width="36"
        height="52"
        rx="4"
        fill="#ffc83a"
        stroke="#7a1a05"
        strokeWidth="2"
      />
      <path
        d="M981 128h22M981 138h22M981 148h14"
        stroke="#7a1a05"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect
        x="979"
        y="58"
        width="26"
        height="20"
        rx="4"
        fill="#20282e"
        stroke="#0a0a0a"
        strokeWidth="2"
      />
      <rect
        x="969"
        y="38"
        width="46"
        height="26"
        rx="8"
        fill="#2c353c"
        stroke="#0a0a0a"
        strokeWidth="2.5"
      />
      <path d="M950 42L1000 30" stroke="#0a0a0a" strokeWidth="11" strokeLinecap="round" />
      <path d="M950 42L1000 30" stroke="#4a555d" strokeWidth="6" strokeLinecap="round" />
      <circle cx="992" cy="51" r="9" fill="#f6f6f4" stroke="#c1121f" strokeWidth="4" />
    </svg>
  )
}
