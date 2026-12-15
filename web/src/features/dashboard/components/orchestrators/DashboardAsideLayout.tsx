import { Reveal } from '@/features/dashboard/components/presenters/Reveal.tsx';
import { CostPanelContainer } from '@/features/dashboard/features/regression-readout/components/orchestrators/CostPanelContainer.tsx';
import { PrecisionPanelContainer } from '@/features/dashboard/features/regression-readout/components/orchestrators/PrecisionPanelContainer.tsx';
import { PredictPanelContainer } from '@/features/dashboard/features/prediction/components/orchestrators/PredictPanelContainer.tsx';
import { selectInterfaceVisible } from '@/features/dashboard/shared/features/dashboard-state/lib/animationPlaybackSelectors.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';

export function DashboardAsideLayout() {
  const visible = useAnimationPlayback(selectInterfaceVisible);
  return (
    <Reveal
      visible={visible}
      from={{ x: 24 }}
      as="aside"
      label="Prédiction et précision"
      className="dashboard-aside"
    >
      <PredictPanelContainer />
      <CostPanelContainer />
      <PrecisionPanelContainer />
    </Reveal>
  );
}
