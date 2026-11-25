interface AspaceLogoProps {
  className?: string;
}

export function AspaceLogo({ className = 'w-8 h-8' }: AspaceLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aspace-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6ffbbe" />
          <stop offset="50%" stopColor="#4edea3" />
          <stop offset="100%" stopColor="#4fdbc8" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="6"
        fill="#0b0f10"
        stroke="url(#aspace-grad)"
        strokeOpacity="0.4"
        strokeWidth="1.25"
      />
      <path
        d="M20 7.5L31 13.75V26.25L20 32.5L9 26.25V13.75L20 7.5Z"
        stroke="url(#aspace-grad)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M20 13.2L26.2 24.8H13.8L20 13.2Z"
        stroke="#4edea3"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="#4edea3"
        fillOpacity="0.14"
      />
      <circle cx="20" cy="21" r="2.2" fill="#91db2a" />
      <circle cx="20" cy="7.5" r="1.6" fill="#4fdbc8" />
      <circle cx="31" cy="26.25" r="1.6" fill="#4edea3" />
      <circle cx="9" cy="26.25" r="1.6" fill="#4edea3" />
    </svg>
  );
}
