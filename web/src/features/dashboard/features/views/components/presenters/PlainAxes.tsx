import { GridLines } from '@/features/dashboard/features/views/components/presenters/GridLines.tsx';
import { PlainAxisTitles } from '@/features/dashboard/features/views/components/presenters/PlainAxisTitles.tsx';
import { TickLabels } from '@/features/dashboard/features/views/components/presenters/TickLabels.tsx';
import type { AxisLayout } from '@/features/dashboard/features/views/types/AxisLayoutTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

type PlainAxesProps = {
  area: Rectangle;
  layout: AxisLayout;
  rem: number;
};

export function PlainAxes({ area, layout, rem }: PlainAxesProps) {
  const { bottom, right } = layout;
  return (
    <>
      <g className="plain-grid">
        <GridLines segments={[...layout.priceGrid, ...layout.kmGrid]} />
      </g>
      <path
        className="plain-axis"
        d={`M${area.x} ${area.y} L${area.x} ${bottom} L${right} ${bottom}`}
      />
      <g className="plain-text">
        <TickLabels kmLabels={layout.kmLabels} priceLabels={layout.priceLabels} />
        <PlainAxisTitles area={area} right={right} bottom={bottom} rem={rem} />
      </g>
    </>
  );
}
