import type { DescentGeometry } from '@/features/docs/DocsTypes.ts';

type DescentTrailProps = {
  geometry: DescentGeometry;
};

export function DescentTrail({ geometry }: DescentTrailProps) {
  return (
    <>
      {geometry.strides.map(({ from, to }) => (
        <line key={to.x} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="figure-step" />
      ))}
      {geometry.dots.map(({ x, y }, i) => (
        <circle key={x} cx={x} cy={y} r={i ? 4 : 6} className="figure-dot" />
      ))}
    </>
  );
}
