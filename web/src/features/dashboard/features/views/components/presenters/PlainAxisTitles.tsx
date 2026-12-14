type PlainAxisTitlesProps = {
  area: { x: number; y: number };
  right: number;
  bottom: number;
  rem: number;
};

export function PlainAxisTitles({ area, right, bottom, rem }: PlainAxisTitlesProps) {
  return (
    <>
      <text x={right - 0.5 * rem} y={bottom - 0.625 * rem} textAnchor="end">
        kilométrage (km)
      </text>
      <text x={area.x - 0.625 * rem} y={area.y - 0.875 * rem} textAnchor="start">
        prix (€)
      </text>
    </>
  );
}
