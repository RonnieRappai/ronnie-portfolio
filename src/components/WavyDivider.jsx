export default function WavyDivider({
  topBg = 'var(--bg)',
  bottomBg = 'var(--surface)',
  stroke = 'var(--line-strong)',
}) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: topBg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="block h-[36px] md:h-[56px] w-full"
      >
        <path
          d="M0,28 C90,10 180,44 270,26 C360,8 450,42 540,24 C630,6 720,44 810,26 C900,8 990,42 1080,24 C1170,6 1260,42 1350,26 C1395,18 1420,22 1440,28 L1440,56 L0,56 Z"
          fill={bottomBg}
        />
        <path
          d="M0,28 C90,10 180,44 270,26 C360,8 450,42 540,24 C630,6 720,44 810,26 C900,8 990,42 1080,24 C1170,6 1260,42 1350,26 C1395,18 1420,22 1440,28"
          fill="none"
          stroke={stroke}
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}
