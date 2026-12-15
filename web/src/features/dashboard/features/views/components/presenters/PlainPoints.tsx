import type { DatasetSample } from '@core/types/CoreTypes.ts';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

type PlainPointsProps = {
  chart: ChartMapping;
  samples: DatasetSample[];
};

export function PlainPoints({ chart, samples }: PlainPointsProps) {
  return (
    <g className="plain-points">
      {samples.map((sample) => (
        <circle key={sample.line} cx={chart.x(sample.km)} cy={chart.y(sample.price)} r={4.5} />
      ))}
    </g>
  );
}
