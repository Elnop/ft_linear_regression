import { WallMarker } from '@/features/dashboard/features/prediction/components/presenters/WallMarker.tsx';
import { useViewShown } from '@/features/dashboard/shared/features/dashboard-state/hooks/useViewShown.ts';
import { usePrediction } from '@/features/dashboard/shared/features/dashboard-state/hooks/usePrediction.ts';
import { useScene } from '@/shared/features/scene/useScene.ts';

export function WallMarkerContainer() {
  const scene = useScene();
  const { price, at } = usePrediction();
  const visible = useViewShown('wall');
  return (
    <WallMarker
      at={visible ? at : null}
      price={price}
      axisY={scene.chart.area.y + scene.chart.area.height}
      width={scene.width}
      height={scene.height}
      rem={scene.rem}
    />
  );
}
