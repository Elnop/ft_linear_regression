import type { AxisLayout } from '@/features/dashboard/features/views/types/AxisLayoutTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

type WallAxesChalkProps = {
  area: Rectangle;
  layout: AxisLayout;
};

export function WallAxesChalk({ area, layout }: WallAxesChalkProps) {
  const { bottom, right, kmGrid, priceGrid } = layout;
  return (
    <g className="wall-axes-chalk" strokeWidth="2.5" strokeLinecap="round" fill="none">
      <path
        d={`M${area.x} ${area.y - 10} L${area.x} ${bottom} L${right + 10} ${bottom}`}
        strokeDasharray="18 5 4 5"
      />
      {kmGrid.map(({ key, x1 }) => (
        <line key={key} x1={x1} x2={x1} y1={bottom} y2={bottom + 7} />
      ))}
      {priceGrid.map(({ key, y1 }) => (
        <line key={key} x1={area.x - 7} x2={area.x} y1={y1} y2={y1} />
      ))}
    </g>
  );
}
