import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

type PriceMarksProps = {
  at: Vec2;
  axisY: number;
  width: number;
};

export function PriceMarks({ at, axisY, width }: PriceMarksProps) {
  return (
    <>
      {axisY > at.y && (
        <svg className="price-guide" width={width} height={axisY + 4}>
          <line
            x1={at.x}
            y1={at.y}
            x2={at.x}
            y2={axisY}
            stroke="var(--acid)"
            strokeWidth="2"
            strokeDasharray="2 8"
            strokeLinecap="round"
            opacity="0.8"
          />
        </svg>
      )}
      <div className="price-halo" style={{ left: at.x, top: at.y }} />
      <div className="price-dot" style={{ left: at.x, top: at.y }} />
    </>
  );
}
