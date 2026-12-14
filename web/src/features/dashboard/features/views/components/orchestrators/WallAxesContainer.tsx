import { WallAxes } from '@/features/dashboard/features/views/components/presenters/WallAxes.tsx';
import { useViewShown } from '@/features/dashboard/shared/features/dashboard-state/hooks/useViewShown.ts';
import { useScene } from '@/shared/features/scene/useScene.ts';

export function WallAxesContainer() {
  const { width, height, rem, chart } = useScene();
  const visible = useViewShown('wall');
  return <WallAxes chart={chart} width={width} height={height} rem={rem} visible={visible} />;
}
