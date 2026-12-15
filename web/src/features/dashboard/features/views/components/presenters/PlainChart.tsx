import { PlainAxes } from '@/features/dashboard/features/views/components/presenters/PlainAxes.tsx';
import { PlainMarks } from '@/features/dashboard/features/views/components/presenters/PlainMarks.tsx';
import { plainChartLabel } from '@/features/dashboard/features/views/lib/plainChartLabel.ts';
import { axisLayout } from '@/features/dashboard/features/views/lib/axisLayout.ts';
import { textSize } from '@/shared/features/type-scale/lib/typeScale.ts';
import type { PlainChartData } from '@/features/dashboard/features/views/types/PlainChartTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';
import '@/features/dashboard/features/views/styles/plain-chart.css';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

type PlainChartProps = {
  chart: ChartMapping;
  scale: { width: number; rem: number };
  rectangle: Rectangle;
  data: PlainChartData;
};

export function PlainChart({ chart, scale, rectangle, data }: PlainChartProps) {
  const fontSize = textSize('xs', scale.width, scale.rem);
  const layout = axisLayout(chart, fontSize, 0.625 * scale.rem);
  return (
    <svg
      width={rectangle.width}
      height={rectangle.height}
      viewBox={`${rectangle.x} ${rectangle.y} ${rectangle.width} ${rectangle.height}`}
      role="img"
      aria-label={plainChartLabel(data.samples.length)}
      fontSize={fontSize}
    >
      <PlainAxes area={chart.area} layout={layout} rem={scale.rem} />
      <PlainMarks chart={chart} data={data} bottom={layout.bottom} fontSize={fontSize} />
    </svg>
  );
}
