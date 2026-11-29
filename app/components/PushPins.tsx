/**
 * The pushpin heads on the About page photos, one shape each, in the site colors. Every head is drawn twice: first with
 * a wide white stroke, which leaves a die-cut edge around the whole shape (like the cursors), then again on top.
 */
function Pin({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-3 -3 54 54"
      className="pointer-events-none absolute left-1/2 top-0 z-10 size-[12cqw] -translate-x-1/2 -translate-y-[55%] overflow-visible drop-shadow-[1px_4px_3px_rgb(3_40_64/0.35)]"
    >
      <g stroke="#fff" strokeWidth="5" strokeLinejoin="round">{children}</g>
      <g>{children}</g>
    </svg>
  );
}

/** The glossy spot that makes a head look rounded. */
const shine = (cx: number, cy: number, rx = 4.5, ry = 2.8) => (
  <ellipse cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(-35 ${cx} ${cy})`} className="fill-white/55" stroke="none" />
);

export const HeartPin = () => (
  <Pin>
    <path className="fill-coral" d="M24 43C11 34 4 26.5 4 17.5 4 11 9 6 15 6c4 0 7.200 2.200 9 5.500C25.800 8.200 29 6 33 6c6 0 11 5 11 11.500C44 26.500 37 34 24 43Z" />
    {shine(13.5, 14.5, 5.5, 3.2)}
  </Pin>
);

export const BlueberryPin = () => (
  <Pin>
    {/* A soft berry blue: the site navy lightened with white. */}
    <circle cx="23" cy="27" r="18" className="fill-[color-mix(in_srgb,var(--color-teal),white_45%)]" />
    <path className="fill-sage" d="M28 11C30 4 36 2 43 4c-2 7-8 10-15 7Z" />
    {/* The little crown on top of the berry. */}
    <path className="fill-[color-mix(in_srgb,var(--color-teal),white_12%)]" d="m25 14 2.600 4.200 4.900-.8-3.100 3.900 2.300 4.400-4.700-1.700-3.500 3.500.2-5-4.500-2.300 4.800-1.300Z" />
    {shine(14, 21, 5.5, 3.5)}
  </Pin>
);

export const FlowerPin = () => (
  <Pin>
    {[0, 72, 144, 216, 288].map((turn) => (
      <ellipse key={turn} cx="24" cy="12.5" rx="9.5" ry="11" transform={`rotate(${turn} 24 24)`} className="fill-plum" />
    ))}
    <circle cx="24" cy="24" r="8" className="fill-highlight" />
    {shine(21.5, 9, 4, 2.5)}
  </Pin>
);

export const AirplanePin = () => (
  <Pin>
    <path
      className="fill-teal"
      transform="rotate(45 24 24)"
      d="M24 2c2.600 0 4 2.800 4 6v10.500L45 29v5.500l-17-5V39l5 4v4l-9-2.500L15 47v-4l5-4v-9.500l-17 5V29l17-10.500V8c0-3.200 1.400-6 4-6Z"
    />
    {shine(27, 17, 4.5, 2)}
  </Pin>
);

export const FlagPin = () => (
  <Pin>
    <rect x="2" y="9" width="44" height="30" rx="4" className="fill-white" />
    <g className="fill-coral" stroke="none">
      {[9, 17.5, 26].map((y) => (
        <rect key={y} x="2" y={y} width="44" height="4.3" rx={y === 9 ? 2 : 0} />
      ))}
      <rect x="2" y="34.5" width="44" height="4.5" rx="2" />
    </g>
    <path className="fill-teal" stroke="none" d="M2 13c0-2.200 1.800-4 4-4h18v17H2Z" />
    <g className="fill-white" stroke="none">
      {[[7, 13.5], [13, 13.5], [19, 13.5], [10, 17.5], [16, 17.5], [7, 21.5], [13, 21.5], [19, 21.5]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" />
      ))}
    </g>
    <rect x="2" y="9" width="44" height="30" rx="4" fill="none" className="stroke-deep/25" strokeWidth="1" />
  </Pin>
);

export const PlantPin = () => (
  <Pin>
    <path className="fill-sage" d="M23 28C10 27 5 19 6 11c10 0 17 6 17 17Z" />
    <path className="fill-sage" d="M25 28c13-1 18-9 17-17-10 0-17 6-17 17Z" />
    {/* The middle leaf is a darker green, so the three read apart. */}
    <path className="fill-[color-mix(in_srgb,var(--color-sage),var(--color-teal)_30%)]" d="M24 29c-8-8-8-18 0-26 8 8 8 18 0 26Z" />
    <path className="fill-coral" d="M13 30h22l-3.200 15.500c-.3 1.200-1.200 2-2.500 2H18.700c-1.300 0-2.200-.8-2.500-2Z" />
    <rect x="10.5" y="26" width="27" height="7" rx="2.5" className="fill-plum" />
    {shine(18, 39, 2, 4)}
  </Pin>
);
