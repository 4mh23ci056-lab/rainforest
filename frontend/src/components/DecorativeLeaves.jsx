export function GoldenLeaf({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 10C30 45 14 85 18 128C21 154 40 168 60 170C80 168 99 154 102 128C106 85 90 45 60 10Z"
        stroke="url(#goldLeafGrad)"
        strokeWidth="1.4"
        fill="url(#goldLeafFill)"
        fillOpacity="0.12"
      />
      <path
        d="M60 18V174M60 56L34 40M60 84L28 65M60 112L30 96M60 66L86 48M60 95L90 77M60 123L88 107"
        stroke="url(#goldLeafGrad)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="goldLeafGrad" x1="18" y1="10" x2="102" y2="174" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9D5AC" />
          <stop offset="0.55" stopColor="#D9B77C" />
          <stop offset="1" stopColor="#8B6B3B" />
        </linearGradient>
        <linearGradient id="goldLeafFill" x1="60" y1="10" x2="60" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9D5AC" stopOpacity="0.3" />
          <stop offset="1" stopColor="#D9B77C" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GoldenFlourish({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 10H88" stroke="url(#lineLeft)" strokeWidth="1" />
      <path d="M132 10H220" stroke="url(#lineRight)" strokeWidth="1" />
      <path
        d="M110 3L116 10L110 17L104 10L110 3Z"
        stroke="#D9B77C"
        strokeWidth="1.2"
        fill="#D9B77C"
        fillOpacity="0.25"
      />
      <circle cx="96" cy="10" r="1.8" fill="#E9D5AC" />
      <circle cx="124" cy="10" r="1.8" fill="#E9D5AC" />
      <defs>
        <linearGradient id="lineLeft" x1="0" y1="10" x2="88" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D9B77C" stopOpacity="0" />
          <stop offset="1" stopColor="#D9B77C" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="lineRight" x1="132" y1="10" x2="220" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D9B77C" stopOpacity="0.85" />
          <stop offset="1" stopColor="#D9B77C" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
