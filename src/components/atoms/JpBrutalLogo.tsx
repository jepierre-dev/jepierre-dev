interface JpBrutalLogoProps {
  className?: string;
}

export function JpBrutalLogo({ className = "h-9 w-9" }: JpBrutalLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      role="img"
      aria-label="Monograma JP de Jean Pierre Ortiz"
      className={className}
    >
      {/* Hard offset brutalist shadow */}
      <rect x="12" y="12" width="108" height="108" fill="var(--line)" />

      {/* Primary Swiss stamp plate */}
      <rect
        x="6"
        y="6"
        width="108"
        height="108"
        fill="var(--surface)"
        stroke="var(--line)"
        strokeWidth="6"
      />

      {/* Precision blueprint spark / terminal cursor accent */}
      <rect x="19" y="26" width="13" height="13" fill="var(--blueprint)" />

      {/* Geometric chamfered J (Pure Ink) */}
      <path
        d="M 40 26 H 55 V 82 L 43 94 H 29 L 19 84 V 68 H 34 V 79 H 40 V 26 Z"
        fill="var(--ink)"
      />

      {/* Geometric chamfered P (International Orange) with crisp rectangular counter */}
      <path
        fillRule="evenodd"
        d="M 63 26 H 90 L 101 37 V 57 L 90 68 H 78 V 94 H 63 V 26 Z M 78 39 V 55 H 86 V 39 H 78 Z"
        fill="var(--accent-bright)"
      />
    </svg>
  );
}
