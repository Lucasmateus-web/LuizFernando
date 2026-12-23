import type { CSSProperties } from "react"

type BrandLogoProps = { animated?: boolean; className?: string }

/**
 * CONS.TREIN wordmark as inline SVG: steel "CONS" with the medical-cross O,
 * fire-gradient "TRE" and "N", and a fire extinguisher standing where the I used to be.
 * The same artwork is exported as /logo.svg and /logo.png.
 */
export function BrandLogo({ animated = false, className }: BrandLogoProps) {
  return (
    <svg className={className} viewBox="0 0 1204 212" role="img" aria-labelledby="brand-logo-title">
      <title id="brand-logo-title">CONS.TREIN</title>
      <defs>
        <linearGradient id="bl-steel" gradientUnits="userSpaceOnUse" x1="0" y1="56" x2="0" y2="196">
          <stop offset="0" stopColor="#2b3035" />
          <stop offset=".4" stopColor="#101315" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
        <linearGradient
          id="bl-steel-dark"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="56"
          x2="0"
          y2="196"
        >
          <stop offset="0" stopColor="#2b3035" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
        <linearGradient id="bl-fire" gradientUnits="userSpaceOnUse" x1="0" y1="56" x2="0" y2="196">
          <stop offset="0" stopColor="#ffb20a" />
          <stop offset=".35" stopColor="#ff5a00" />
          <stop offset=".75" stopColor="#d4141c" />
          <stop offset="1" stopColor="#8f0b12" />
        </linearGradient>
        <linearGradient id="bl-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff3a3f" />
          <stop offset=".6" stopColor="#d4141c" />
          <stop offset="1" stopColor="#8f0b12" />
        </linearGradient>
        <linearGradient id="bl-cross" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d3d9dc" />
        </linearGradient>
        <linearGradient id="bl-ext" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f0b12" />
          <stop offset=".3" stopColor="#e8242d" />
          <stop offset=".42" stopColor="#ff5b52" />
          <stop offset=".7" stopColor="#d4141c" />
          <stop offset="1" stopColor="#76060d" />
        </linearGradient>
      </defs>
      <path
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "100ms" } as CSSProperties}
        d="M122 194Q77.4 198 48 198Q28.4 198 19.2 188.8Q10 179.6 10 160V96Q10 75 19.5 65.5Q29 56 50 56H122V84H58Q46 84 46 96V160Q46 164.6 48.7 167.3Q51.4 170 55.6 170Q59.8 170 64.8 169.9Q69.8 169.8 75.2 169.6Q80.6 169.4 86.1 169.2Q91.6 169 100.3 168.4Q109 167.8 122 167Z"
        fill="url(#bl-steel)"
        stroke="#c9d1d7"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <g
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "170ms" } as CSSProperties}
      >
        <rect
          x="133.0"
          y="56"
          width="112"
          height="140"
          rx="9"
          fill="url(#bl-red)"
          stroke="#0a0a0a"
          strokeWidth="3"
          paintOrder="stroke"
        />
        <path
          d="M172.0 78h34v31.0h25.0v34h-25.0v31.0h-34v-31.0h-25.0v-34h25.0z"
          fill="url(#bl-cross)"
        />
        <rect x="137.0" y="60" width="104" height="5" rx="2.5" fill="#fff" opacity=".28" />
      </g>
      <path
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "240ms" } as CSSProperties}
        d="M378 196H340L292 112V196H256V56H294L342 140V56H378Z"
        fill="url(#bl-steel)"
        stroke="#c9d1d7"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <path
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "310ms" } as CSSProperties}
        d="M390.8 167Q445.6 170 465 170Q469.6 170 472.3 167.3Q475 164.6 475 160V142H429Q408 142 398.5 132.5Q389 123 389 102V96Q389 75 398.5 65.5Q408 56 429 56H499.2V84H437Q425 84 425 96V100Q425 112 437 112H473Q492.6 112 501.8 121.2Q511 130.4 511 150V160Q511 179.6 501.8 188.8Q492.6 198 473 198Q462.8 198 451.4 197.6L433 196.8Q412.6 195.8 390.8 194Z"
        fill="url(#bl-steel)"
        stroke="#c9d1d7"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <path
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "380ms" } as CSSProperties}
        d="M518 166H554V196H518Z"
        fill="url(#bl-steel-dark)"
        stroke="#c9d1d7"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <path
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "450ms" } as CSSProperties}
        d="M641 196H605V84H563V56H683V84H641Z"
        fill="url(#bl-fire)"
        stroke="#0a0a0a"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <path
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "520ms" } as CSSProperties}
        d="M694 56H778Q799 56 808.5 65.5Q818 75 818 96V114Q818 130.6 812.5 139.8Q807 149 795 152L820 196H781L758 154H730V196H694ZM782 96Q782 84 770 84H730V126H770Q782 126 782 114Z"
        fill="url(#bl-fire)"
        stroke="#0a0a0a"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <path
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "590ms" } as CSSProperties}
        d="M942 196H831V56H942V84H867V111H926V139H867V168H942Z"
        fill="url(#bl-fire)"
        stroke="#0a0a0a"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <g transform="translate(855.4 18)">
        <g
          className={animated ? "brand-logo-flame" : undefined}
          style={{ "--d": "760ms" } as CSSProperties}
        >
          <path
            d="M20 52C5 52 0 38 7 28c3-4 6-7 6-12 0-6 3-11 8-16 0 12 8 15 13 24 6 11 3 28-14 28z"
            fill="#ff7a00"
            stroke="#0a0a0a"
            strokeWidth="2.5"
            paintOrder="stroke"
          />
          <path d="M21 51c-9 0-13-8-9-15 2-3 4-5 4-9 4 4 4 8 8 11 4 4 4 13-3 13z" fill="#ffc21a" />
        </g>
      </g>
      <g
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "700ms" } as CSSProperties}
      >
        <path
          d="M1010.0 52C1036.0 14 1152.0 10 1188.0 50L1188.0 78"
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1010.0 52C1036.0 14 1152.0 10 1188.0 50L1188.0 78"
          fill="none"
          stroke="#3b464e"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M1180.0 78h16l8 32h-32z"
          fill="#2b343a"
          stroke="#0a0a0a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect
          x="960.0"
          y="72"
          width="64"
          height="124"
          rx="19"
          fill="url(#bl-ext)"
          stroke="#0a0a0a"
          strokeWidth="3"
        />
        <rect x="960.0" y="180" width="64" height="16" rx="8" fill="#14191d" />
        <path d="M971.0 86c3-8 10-11 17-11v30c-8 0-14 2-17 8z" fill="#fff" opacity=".22" />
        <rect
          x="974.0"
          y="116"
          width="36"
          height="52"
          rx="4"
          fill="#ffc83a"
          stroke="#7a1a05"
          strokeWidth="2"
        />
        <path
          d="M981.0 128h22M981.0 138h22M981.0 148h14"
          stroke="#7a1a05"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect
          x="979.0"
          y="58"
          width="26"
          height="20"
          rx="4"
          fill="#20282e"
          stroke="#0a0a0a"
          strokeWidth="2"
        />
        <rect
          x="969.0"
          y="38"
          width="46"
          height="26"
          rx="8"
          fill="#2c353c"
          stroke="#0a0a0a"
          strokeWidth="2.5"
        />
        <path d="M950.0 42L1000.0 30" stroke="#0a0a0a" strokeWidth="11" strokeLinecap="round" />
        <path d="M950.0 42L1000.0 30" stroke="#4a555d" strokeWidth="6" strokeLinecap="round" />
        <circle cx="992.0" cy="51" r="9" fill="#f6f6f4" stroke="#c1121f" strokeWidth="4" />
        <path
          d="M992.0 51l4.5-5"
          fill="none"
          stroke="#10161a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="992.0" cy="51" r="2" fill="#10161a" />
      </g>
      <path
        className={animated ? "brand-logo-part" : undefined}
        style={{ "--d": "730ms" } as CSSProperties}
        d="M1164 196H1126L1078 112V196H1042V56H1080L1128 140V56H1164Z"
        fill="url(#bl-fire)"
        stroke="#0a0a0a"
        strokeWidth="3"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
    </svg>
  )
}
