import { HeadBar } from '@/features/dashboard/components/presenters/HeadBar.tsx';
import { Reveal } from '@/features/dashboard/components/presenters/Reveal.tsx';
import { ViewTogglesContainer } from '@/features/dashboard/features/views/components/orchestrators/ViewTogglesContainer.tsx';
import { HeaderChipsContainer } from '@/features/dashboard/features/regression-readout/components/orchestrators/HeaderChipsContainer.tsx';
import { selectInterfaceVisible } from '@/features/dashboard/shared/features/dashboard-state/lib/animationPlaybackSelectors.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';

export function DashboardHeadLayout() {
  const visible = useAnimationPlayback(selectInterfaceVisible);
  return (
    <Reveal visible={visible} from={{ y: -12 }} className="dashboard-head-slot">
      <HeadBar chips={<HeaderChipsContainer />} toggles={<ViewTogglesContainer />} />
    </Reveal>
  );
}
