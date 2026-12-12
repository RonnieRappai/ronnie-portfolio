// Pixel-matched vector paths extracted directly from the uploaded 204x96 RR. logo PNG
export const R_PATH =
  'M 8 10 H 49 C 65 10 75 20 75 36 C 75 49 69 57 58 61 L 78 90 H 54 L 35 62 H 27 V 90 H 8 Z M 27 25 V 48 H 45 C 51 48 54 44 54 36 C 54 29 51 25 45 25 Z';

export const DOT_PATH =
  'M 173 71 Q 184 70 195 71 Q 198 81 195 91 Q 184 92 173 91 Q 170 81 173 71 Z';

export function RRLogo({ className = 'h-7 w-auto', ink = 'currentColor', dotColor = '#ff4400' }) {
  return (
    <svg
      viewBox="0 0 204 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      role="img"
      aria-label="RR."
    >
      <path d={R_PATH} fill={ink} fillRule="evenodd" />
      <g transform="translate(83, 0)">
        <path d={R_PATH} fill={ink} fillRule="evenodd" />
      </g>
      <path d={DOT_PATH} fill={dotColor} />
    </svg>
  );
}
