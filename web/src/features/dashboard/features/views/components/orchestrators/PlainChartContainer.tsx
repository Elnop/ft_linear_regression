import { OverlayPanel } from '@/features/dashboard/features/views/components/presenters/OverlayPanel.tsx';
import { PlainChart } from '@/features/dashboard/features/views/components/presenters/PlainChart.tsx';
import { overlayRectangle } from '@/features/dashboard/features/views/lib/overlayRectangle.ts';
import { useViewShown } from '@/features/dashboard/shared/features/dashboard-state/hooks/useViewShown.ts';
import { usePrediction } from '@/features/dashboard/shared/features/dashboard-state/hooks/usePrediction.ts';
import { lineSegment } from '@/shared/features/scene/lib/lineSegment.ts';
import { selectUsableThetas } from '@/features/dashboard/shared/features/dashboard-state/lib/selectUsableThetas.ts';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';
import { useScene } from '@/shared/features/scene/useScene.ts';

export function PlainChartContainer() {
  const { width, rem, chart } = useScene();
  const visible = useViewShown('chart');
  const visiblePoints = useAnimationPlayback((state) => state.visiblePoints);
  const samples = useRegression((state) => state.samples);
  const thetas = useRegression(selectUsableThetas);
  const { mileage, price, at } = usePrediction();
  const rectangle = overlayRectangle(chart, width);

  return (
    <OverlayPanel visible={visible} rectangle={rectangle}>
      <PlainChart
        chart={chart}
        width={width}
        rem={rem}
        rectangle={rectangle}
        samples={samples.slice(0, visiblePoints)}
        line={thetas ? lineSegment(thetas, chart, chart.area) : null}
        prediction={at && mileage !== null && price !== null ? { km: mileage, price, at } : null}
      />
    </OverlayPanel>
  );
}
