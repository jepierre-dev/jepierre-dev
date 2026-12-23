interface JpBrutalLogoProps {
  className?: string;
}

const PLATE_POINTS = "6,6 90,6 112,28 112,112 18,112 6,100";
const J_PATH = "M 39 28 H 58 V 84 L 44 98 H 27 L 15 86 V 65 H 33 V 79 H 39 V 28 Z";
const P_PATH =
  "M 54 28 H 89 L 102 41 V 62 L 89 75 H 73 V 98 H 54 V 28 Z M 73 43 V 60 H 84 V 43 H 73 Z";

export function JpBrutalLogo({ className = "h-10 w-10" }: JpBrutalLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      role="img"
      aria-label="Monograma brutalista JP de Jean Pierre Ortiz"
      className={className}
    >
      {/* Hard offset International Orange brutalist slab shadow */}
      <g transform="translate(9, 9)">
        <polygon
          points={PLATE_POINTS}
          fill="var(--accent-bright)"
          stroke="var(--line)"
          strokeWidth="4.5"
          strokeLinejoin="miter"
        />
      </g>

      {/* Chamfered industrial dark steel plate */}
      <polygon
        points={PLATE_POINTS}
        fill="#0D0D0D"
        stroke="var(--line)"
        strokeWidth="5"
        strokeLinejoin="miter"
      />

      {/* Industrial registration ticks */}
      <rect x="15" y="15" width="7" height="5" fill="var(--accent-bright)" />
      <rect x="25" y="15" width="12" height="5" fill="#F4F3EE" />

      {/* Cobalt Blueprint screen-print misregistration shadow for J */}
      <g transform="translate(5, 5)">
        <path d={J_PATH} fill="var(--blueprint)" />
      </g>

      {/* Ultra-heavy chamfered J */}
      <path d={J_PATH} fill="#F4F3EE" />

      {/* Interlocking P carving into J with hard black knockout stroke */}
      <path
        fillRule="evenodd"
        d={P_PATH}
        fill="var(--accent-bright)"
        stroke="#0D0D0D"
        strokeWidth="7"
        strokeLinejoin="miter"
        paintOrder="stroke fill"
      />
    </svg>
  );
}
