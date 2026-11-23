export default function CuerpoLogo({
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
      <path
        d="M47 30c2-10 9-16 17-16s15 6 17 16"
        stroke="var(--color-coral)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="64" cy="34" r="18" fill="var(--color-sun)" />
      <circle cx="58" cy="34" r="2.4" fill="var(--color-ink)" />
      <circle cx="70" cy="34" r="2.4" fill="var(--color-ink)" />
      <path
        d="M59 41c3 3 7 3 10 0"
        stroke="var(--color-ink)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M52 54h24a8 8 0 0 1 8 8v20a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6V62a8 8 0 0 1 8-8Z"
        fill="var(--color-coral)"
      />
      <path
        d="M52 62 38 76"
        stroke="var(--color-coral)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M76 62 90 50"
        stroke="var(--color-coral)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M96 36c4-4 8-4 11 0"
        stroke="var(--color-sun)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M56 88v18"
        stroke="var(--color-sky)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M72 88v18"
        stroke="var(--color-sky)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M51 110h10"
        stroke="var(--color-sky)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M67 110h10"
        stroke="var(--color-sky)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M104 24c1 5 4 8 9 9-5 1-8 4-9 9-1-5-4-8-9-9 5-1 8-4 9-9Z"
        fill="var(--color-grass)"
      />
    </svg>
  );
}