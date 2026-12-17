import type { CSSProperties } from "react"

const logoLetters = [
  { text: "C", x: 58, y: 222, fill: "url(#welcome-logo-metal)", delay: 100 },
  { text: "N", x: 246, y: 222, fill: "url(#welcome-logo-metal)", delay: 260 },
  { text: "S", x: 354, y: 222, fill: "url(#welcome-logo-metal)", delay: 330 },
  { text: ".", x: 462, y: 222, fill: "url(#welcome-logo-metal-dark)", delay: 400 },
  { text: "T", x: 512, y: 222, fill: "url(#welcome-logo-fire)", delay: 470 },
  { text: "R", x: 598, y: 222, fill: "url(#welcome-logo-fire)", delay: 540 },
  { text: "E", x: 704, y: 222, fill: "url(#welcome-logo-fire)", delay: 610 },
  { text: "N", x: 826, y: 222, fill: "url(#welcome-logo-fire)", delay: 680 },
]

/** Brand wordmark, drawn as SVG so it stays sharp at every size. */
export function WelcomeLogo() {
  return (
    <svg
      className="welcome-logo-svg"
      viewBox="0 0 980 340"
      role="img"
      aria-labelledby="welcome-logo-title"
    >
      <title id="welcome-logo-title">CONS.TREIN</title>
      <defs>
        <linearGradient id="welcome-logo-metal" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#8F9AA3" />
          <stop offset="18%" stopColor="#D5DEE5" />
          <stop offset="38%" stopColor="#3D4850" />
          <stop offset="72%" stopColor="#111B20" />
          <stop offset="100%" stopColor="#02090B" />
        </linearGradient>
        <linearGradient id="welcome-logo-metal-dark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#59646D" />
          <stop offset="100%" stopColor="#04090B" />
        </linearGradient>
        <linearGradient id="welcome-logo-fire" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FFB20A" />
          <stop offset="28%" stopColor="#FF4D00" />
          <stop offset="70%" stopColor="#C1121F" />
          <stop offset="100%" stopColor="#4E0207" />
        </linearGradient>
        <linearGradient id="welcome-logo-red" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF1E24" />
          <stop offset="55%" stopColor="#C80008" />
          <stop offset="100%" stopColor="#5E0004" />
        </linearGradient>
        <linearGradient id="welcome-logo-cross" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#F7F2E8" />
          <stop offset="45%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#C9D1D4" />
        </linearGradient>
        <linearGradient id="welcome-logo-extinguisher" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF6A69" />
          <stop offset="22%" stopColor="#F51018" />
          <stop offset="72%" stopColor="#B40008" />
          <stop offset="100%" stopColor="#4C0205" />
        </linearGradient>
        <linearGradient id="welcome-logo-highlight" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.54" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <filter id="welcome-logo-depth" x="-12%" y="-20%" width="124%" height="150%">
          <feDropShadow dx="0" dy="5" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.42" />
          <feDropShadow
            dx="0"
            dy="1"
            stdDeviation="0.35"
            floodColor="#FFFFFF"
            floodOpacity="0.18"
          />
        </filter>
        <filter id="welcome-logo-hot-depth" x="-14%" y="-22%" width="128%" height="160%">
          <feDropShadow dx="0" dy="5" stdDeviation="2.4" floodColor="#000000" floodOpacity="0.44" />
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#F77F00" floodOpacity="0.2" />
        </filter>
      </defs>

      <g className="welcome-logo-flame" style={{ "--d": "760ms" } as CSSProperties}>
        <path
          d="M764 52 C748 76 772 89 746 111 C728 126 736 150 764 154 C796 158 812 138 801 116 C794 100 812 88 790 70 C783 86 765 80 764 52 Z"
          fill="#F77F00"
        />
        <path
          d="M765 88 C755 104 771 113 756 127 C746 137 752 150 768 152 C786 154 796 140 789 127 C783 116 795 109 781 99 C778 110 765 105 765 88 Z"
          fill="#FFB20A"
          opacity="0.95"
        />
      </g>

      <g className="welcome-logo-mark" filter="url(#welcome-logo-depth)">
        <g className="welcome-logo-letter" style={{ "--d": "180ms" } as CSSProperties}>
          <rect x="154" y="104" width="94" height="116" rx="4" fill="url(#welcome-logo-red)" />
          <rect
            x="184"
            y="126"
            width="34"
            height="72"
            rx="2"
            fill="url(#welcome-logo-cross)"
            stroke="#C8D0D5"
            strokeWidth="1.2"
          />
          <rect
            x="166"
            y="145"
            width="70"
            height="34"
            rx="2"
            fill="url(#welcome-logo-cross)"
            stroke="#C8D0D5"
            strokeWidth="1.2"
          />
          <path
            d="M184 126 H218 V137 H184 Z M166 145 H236 V156 H166 Z"
            fill="#FFFFFF"
            opacity="0.34"
          />
          <rect x="158" y="104" width="86" height="5" fill="#FF4B4F" opacity="0.9" />
          <rect x="154" y="214" width="94" height="6" fill="#2A0002" opacity="0.42" />
        </g>

        {logoLetters.map((letter, index) => (
          <text
            key={`${letter.text}-${index}`}
            className="welcome-logo-letter welcome-logo-text"
            x={letter.x}
            y={letter.y}
            fill={letter.fill}
            stroke="#050505"
            strokeWidth="4"
            paintOrder="stroke fill"
            style={{ "--d": `${letter.delay}ms` } as CSSProperties}
          >
            {letter.text}
          </text>
        ))}
      </g>

      <g
        className="welcome-logo-extinguisher"
        style={{ "--d": "700ms" } as CSSProperties}
        filter="url(#welcome-logo-hot-depth)"
      >
        <path
          d="M806 112 C814 88 852 86 866 108 C874 120 873 137 862 150"
          fill="none"
          stroke="#0A1418"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M858 105 C903 96 934 118 944 165 L953 204"
          fill="none"
          stroke="#101A1E"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path d="M935 200 L974 192 L980 220 L943 228 Z" fill="#050A0D" />
        <rect x="812" y="72" width="28" height="26" rx="7" fill="#101A1E" />
        <rect x="803" y="96" width="50" height="34" rx="8" fill="#131E22" />
        <rect
          x="818"
          y="118"
          width="48"
          height="142"
          rx="19"
          fill="url(#welcome-logo-extinguisher)"
        />
        <rect x="826" y="141" width="28" height="64" rx="3" fill="#FFD261" opacity="0.9" />
        <path
          d="M825 126 C837 116 856 122 861 137 L861 158 C851 148 837 147 823 153 Z"
          fill="#FFFFFF"
          opacity="0.24"
        />
        <path
          d="M834 141 L854 141 L854 202 C844 204 838 203 826 200 Z"
          fill="#FFE08A"
          opacity="0.28"
        />
        <rect x="817" y="245" width="50" height="18" rx="7" fill="#040A0C" />
        <circle cx="842" cy="87" r="17" fill="#F4F4F2" stroke="#C1121F" strokeWidth="6" />
        <path
          d="M837 80 L845 88 L850 98"
          fill="none"
          stroke="#C1121F"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M795 80 L834 91" stroke="#101A1E" strokeWidth="12" strokeLinecap="round" />
        <rect
          x="854"
          y="83"
          width="40"
          height="12"
          rx="3"
          fill="#FFB20A"
          transform="rotate(-10 854 83)"
        />
      </g>
    </svg>
  )
}
