import type { Sample } from '@core/types/CoreTypes.ts';
import { GridLines } from '@/features/dashboard/features/views/components/presenters/GridLines.tsx';
import { PlainAxisTitles } from '@/features/dashboard/features/views/components/presenters/PlainAxisTitles.tsx';
import { PlainPoints } from '@/features/dashboard/features/views/components/presenters/PlainPoints.tsx';
import { PlainPredictionMark } from '@/features/dashboard/features/views/components/presenters/PlainPredictionMark.tsx';
import { TickLabels } from '@/features/dashboard/features/views/components/presenters/TickLabels.tsx';
import { axisLayout } from '@/features/dashboard/features/views/lib/axisLayout.ts';
import { textSize } from '@/shared/features/type-scale/lib/typeScale.ts';
import type { PlainPrediction } from '@/features/dashboard/features/views/types/PlainChartTypes.ts';
import type { Rectangle, Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import '@/features/dashboard/features/views/styles/plain-chart.css';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

type PlainChartProps = {
  chart: ChartMapping;
  scale: { width: number; rem: number };
  rectangle: Rectangle;
  samples: Sample[];
  line: [Vec2, Vec2] | null;
  prediction: PlainPrediction | null;
};

export function PlainChart({
  chart,
  scale,
  rectangle,
  samples,
  line,
  prediction,
}: PlainChartProps) {
  const { area } = chart;
  const fontSize = textSize('xs', scale.width, scale.rem);
  const layout = axisLayout(chart, fontSize, 0.625 * scale.rem);
  return (
    <svg
      width={rectangle.width}
      height={rectangle.height}
      viewBox={`${rectangle.x} ${rectangle.y} ${rectangle.width} ${rectangle.height}`}
      role="img"
      aria-label={[
        `Prix en fonction du kilométrage : ${samples.length} voitures`,
        'et droite de régression',
      ].join(' ')}
      fontSize={fontSize}
    >
      <g className="plain-grid">
        <GridLines segments={[...layout.priceGrid, ...layout.kmGrid]} />
      </g>
      <path
        className="plain-axis"
        d={`M${area.x} ${area.y} L${area.x} ${layout.bottom} L${layout.right} ${layout.bottom}`}
      />
      <g className="plain-text">
        <TickLabels kmLabels={layout.kmLabels} priceLabels={layout.priceLabels} />
        <PlainAxisTitles area={area} right={layout.right} bottom={layout.bottom} rem={scale.rem} />
      </g>
      {line && (
        <line className="plain-line" x1={line[0].x} y1={line[0].y} x2={line[1].x} y2={line[1].y} />
      )}
      <PlainPoints chart={chart} samples={samples} />
      {prediction && (
        <PlainPredictionMark
          prediction={prediction}
          area={area}
          bottom={layout.bottom}
          fontSize={fontSize}
        />
      )}
    </svg>
  );
}
