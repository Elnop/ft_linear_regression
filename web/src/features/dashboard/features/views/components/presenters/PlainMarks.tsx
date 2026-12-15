import { PlainLine } from '@/features/dashboard/features/views/components/presenters/PlainLine.tsx';
import { PlainPoints } from '@/features/dashboard/features/views/components/presenters/PlainPoints.tsx';
import { PlainPredictionMark } from '@/features/dashboard/features/views/components/presenters/PlainPredictionMark.tsx';
import type { PlainChartData } from '@/features/dashboard/features/views/types/PlainChartTypes.ts';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

type PlainMarksProps = {
  chart: ChartMapping;
  data: PlainChartData;
  bottom: number;
  fontSize: number;
};

export function PlainMarks({ chart, data, bottom, fontSize }: PlainMarksProps) {
  return (
    <>
      {data.line && <PlainLine line={data.line} />}
      <PlainPoints chart={chart} samples={data.samples} />
      {data.prediction && (
        <PlainPredictionMark
          prediction={data.prediction}
          area={chart.area}
          bottom={bottom}
          fontSize={fontSize}
        />
      )}
    </>
  );
}
