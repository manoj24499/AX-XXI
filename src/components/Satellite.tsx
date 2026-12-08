/** Original line-art satellite, drawn in SVG. */
export default function Satellite({ className }: { className?: string }) {
  const panelCells = (x: number, flip = 1) =>
    Array.from({ length: 6 }, (_, i) => (
      <line
        key={i}
        x1={x + flip * i * 38}
        y1="0"
        x2={x + flip * i * 38}
        y2="120"
        stroke="#6aa4ff"
        strokeOpacity="0.35"
      />
    ));
  return (
    <svg
      viewBox="0 0 760 240"
      className={className}
      role="img"
      aria-label="Illustration of a satellite with two solar arrays"
    >
      <defs>
        <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#15233f" />
          <stop offset="1" stopColor="#0a1220" />
        </linearGradient>
        <linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5f7fb" />
          <stop offset="1" stopColor="#aab4c6" />
        </linearGradient>
      </defs>

      {/* left array */}
      <g transform="translate(20 60)">
        <rect width="230" height="120" fill="url(#panel)" stroke="#6aa4ff" strokeOpacity="0.6" />
        {panelCells(0)}
        {[30, 60, 90].map((y) => (
          <line key={y} x1="0" y1={y} x2="230" y2={y} stroke="#6aa4ff" strokeOpacity="0.35" />
        ))}
      </g>
      <line x1="250" y1="120" x2="318" y2="120" stroke="#8da0bd" strokeWidth="3" />

      {/* right array */}
      <g transform="translate(510 60)">
        <rect width="230" height="120" fill="url(#panel)" stroke="#6aa4ff" strokeOpacity="0.6" />
        {panelCells(0)}
        {[30, 60, 90].map((y) => (
          <line key={y} x1="0" y1={y} x2="230" y2={y} stroke="#6aa4ff" strokeOpacity="0.35" />
        ))}
      </g>
      <line x1="442" y1="120" x2="510" y2="120" stroke="#8da0bd" strokeWidth="3" />

      {/* bus */}
      <rect x="318" y="82" width="124" height="76" rx="4" fill="url(#body)" />
      <rect x="318" y="82" width="124" height="76" rx="4" fill="none" stroke="#fff" strokeOpacity="0.6" />
      <text
        x="380"
        y="128"
        textAnchor="middle"
        fontFamily="var(--font-display), Impact, sans-serif"
        fontWeight="800"
        fontSize="30"
        fill="#0b0d12"
      >
        AX-XXI
      </text>
      {/* antenna */}
      <line x1="380" y1="82" x2="380" y2="44" stroke="#8da0bd" strokeWidth="2" />
      <circle cx="380" cy="40" r="6" fill="none" stroke="#6aa4ff" strokeWidth="2" />
    </svg>
  );
}
