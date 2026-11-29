export function CrimsonXMark({ className = 'h-3 w-3', strokeWidth = 1.75 }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 3L13 13M13 3L3 13"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
    </svg>
  );
}

export function CrimsonMoonWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 560 560"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <mask id="balemoon-crescent-mask">
          <rect width="560" height="560" fill="black" />
          <circle cx="280" cy="280" r="196" fill="white" />
          <circle cx="332" cy="242" r="172" fill="black" />
        </mask>
      </defs>

      {/* Outer orbital ring */}
      <circle
        cx="280"
        cy="280"
        r="242"
        stroke="#C8102E"
        strokeWidth="0.75"
        strokeOpacity="0.22"
        strokeDasharray="3 9"
      />

      {/* Primary eclipsed ring */}
      <circle
        cx="280"
        cy="280"
        r="196"
        stroke="#C8102E"
        strokeWidth="1"
        strokeOpacity="0.34"
      />

      {/* Carved Balemoon crescent silhouette */}
      <circle
        cx="280"
        cy="280"
        r="196"
        fill="#C8102E"
        fillOpacity="0.065"
        mask="url(#balemoon-crescent-mask)"
      />

      {/* Inner eclipsed arc ring */}
      <circle
        cx="332"
        cy="242"
        r="172"
        stroke="#FF1E42"
        strokeWidth="0.75"
        strokeOpacity="0.24"
      />

      {/* Geometric crosshairs & ticks */}
      <path
        d="M280 18V62M280 498V542M18 280H62M498 280H542"
        stroke="#C8102E"
        strokeWidth="1"
        strokeOpacity="0.32"
      />

      {/* Diagonal scythe axes */}
      <path
        d="M118 442L442 118"
        stroke="#FF1E42"
        strokeWidth="0.75"
        strokeOpacity="0.22"
      />

      {/* Center X focal node */}
      <path
        d="M272 272L288 288M288 272L272 288"
        stroke="#FF1E42"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
    </svg>
  );
}
