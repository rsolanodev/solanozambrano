export default function CocinaLogo({
  className,
  size = 144,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 128 128"
      width={size}
      height={size}
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {/* Steam curls */}
      <path
        d="M46 38c0-6 5-7 5-13M64 34c0-7 5-8 5-15M82 38c0-6 5-7 5-13"
        stroke="var(--color-sun)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Pot lid */}
      <path
        d="M32 52h64c2.8 0 5 2.2 5 5v2H27v-2c0-2.8 2.2-5 5-5Z"
        fill="var(--color-coral)"
      />
      <rect
        x="55"
        y="43"
        width="18"
        height="9"
        rx="4.5"
        fill="var(--color-ink)"
      />
      {/* Pot handles */}
      <path
        d="M27 65h-9c-2.5 0-4 1.8-4 4v2c0 2.2 1.5 4 4 4h9M101 65h9c2.5 0 4 1.8 4 4v2c0 2.2-1.5 4-4 4h-9"
        stroke="var(--color-ink)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Pot body */}
      <path
        d="M29 59h70v32c0 10.5-8.5 19-19 19H48c-10.5 0-19-8.5-19-19V59Z"
        fill="var(--color-sky)"
        stroke="var(--color-ink)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Soft highlight band */}
      <path
        d="M42 74h44"
        stroke="var(--color-paper)"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Leaf sprig */}
      <path
        d="M84 96c8-4 15-11 16-19-8 1-15 6-18 14"
        fill="var(--color-grass)"
        stroke="var(--color-ink)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="91" r="4" fill="var(--color-sun)" />
    </svg>
  );
}
