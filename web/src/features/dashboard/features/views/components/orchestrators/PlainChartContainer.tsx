import { OverlayPanel } from '@/features/dashboard/features/views/components/presenters/OverlayPanel.tsx';
import { PlainChart } from '@/features/dashboard/features/views/components/presenters/PlainChart.tsx';
import { usePlainChartData } from '@/features/dashboard/features/views/hooks/usePlainChartData.ts';
import { overlayRectangle } from '@/features/dashboard/features/views/lib/overlayRectangle.ts';
import { useViewShown } from '@/features/dashboard/shared/features/dashboard-state/hooks/useViewShown.ts';
import { useScene } from '@/shared/features/scene/useScene.ts';

export function PlainChartContainer() {
  const scene = useScene();
  const visible = useViewShown('chart');
  const rectangle = overlayRectangle(scene.chart, scene.width);
  const data = usePlainChartData(scene.chart);

  return (
    <OverlayPanel visible={visible} rectangle={rectangle}>
      <PlainChart
        chart={scene.chart}
        scale={{ width: scene.width, rem: scene.rem }}
        rectangle={rectangle}
        samples={data.samples}
        line={data.line}
        prediction={data.prediction}
      />
    </OverlayPanel>
  );
}
