interface ChronoSoftBrutalLogoProps {
  className?: string;
}

const CS_MAIN_PATH =
  "M 511 447 L 388 447 C 368 502, 328 534, 275 534 C 185 534, 130 448, 130 328 C 130 208, 185 125, 275 125 C 332 125, 368 156, 375 204 C 382 285, 420 348, 550 376 C 658 400, 692 418, 692 464 C 692 512, 650 541, 590 541 C 560 541, 536 532, 519 517 C 504 555, 480 588, 449 614 C 490 642, 538 656, 590 656 C 725 656, 817 576, 817 464 C 817 340, 760 298, 650 276 C 540 254, 520 236, 518 198 C 508 82, 412 0, 275 0 C 112 0, 0 138, 0 328 C 0 518, 112 656, 275 656 C 405 656, 495 572, 511 447 Z";

const CS_BOTTOM_ARC =
  "M 519 517 C 504 555, 480 588, 449 614 C 490 642, 538 656, 590 656 C 725 656, 817 576, 817 464 L 692 464 C 692 512, 650 541, 590 541 C 560 541, 536 532, 519 517 Z";

const CS_TOP_ARC =
  "M 454 39 C 492 12, 538 2, 590 2 C 708 2, 795 80, 811 193 L 681 193 C 668 148, 635 124, 590 124 C 568 124, 548 129, 532 138 C 514 98, 487 64, 454 39 Z";

export function ChronoSoftBrutalLogo({
  className = "h-14 w-auto",
}: ChronoSoftBrutalLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-56 -56 800 960"
      role="img"
      aria-label="Logo ChronoSoft estilo Swiss Neo-Brutalist"
      className={className}
    >
      {/* Solid offset brutalist shadow */}
      <g transform="translate(32, 32)">
        <g transform="translate(656, 0) rotate(90)">
          <path
            d={CS_MAIN_PATH}
            fill="var(--line)"
            stroke="var(--line)"
            strokeWidth="26"
            strokeLinejoin="miter"
          />
          <path
            d={CS_TOP_ARC}
            fill="var(--line)"
            stroke="var(--line)"
            strokeWidth="26"
            strokeLinejoin="miter"
          />
        </g>
      </g>

      {/* Main CS monogram with flat Swiss color blocking */}
      <g transform="translate(656, 0) rotate(90)">
        <path
          d={CS_MAIN_PATH}
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth="26"
          strokeLinejoin="miter"
        />
        <path
          d={CS_BOTTOM_ARC}
          fill="var(--blueprint)"
          stroke="var(--line)"
          strokeWidth="26"
          strokeLinejoin="miter"
        />
        <path
          d={CS_TOP_ARC}
          fill="var(--accent-bright)"
          stroke="var(--line)"
          strokeWidth="26"
          strokeLinejoin="miter"
        />
      </g>
    </svg>
  );
}
