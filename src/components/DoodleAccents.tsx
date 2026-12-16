export function CrownDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 34L4 12L21 22L32 6L43 22L60 12L56 34H8Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 40H54"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrushUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 20"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 13C64 6 178 4 256 9"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SquiggleStroke({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 13C16 4 26 16 38 8C50 0 62 15 74 8C86 1 98 14 116 6"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 4L24.5 14.5L36 16L27.5 23.5L30 35L20 29L10 35L12.5 23.5L4 16L15.5 14.5L20 4Z"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BoltDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 52"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M22 3L6 27H19L13 49L30 23H17L22 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CurvedArrowDoodle({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 6C16 4 28 12 36 27M36 27L25 25M36 27L40 16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
