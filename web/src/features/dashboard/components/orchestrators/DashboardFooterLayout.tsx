import { Reveal } from '@/features/dashboard/components/presenters/Reveal.tsx';
import { ControlBarContainer } from '@/features/dashboard/features/training/components/orchestrators/ControlBarContainer.tsx';
import { selectInterfaceVisible } from '@/features/dashboard/shared/features/dashboard-state/lib/animationPlaybackSelectors.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';

export function DashboardFooterLayout() {
  const visible = useAnimationPlayback(selectInterfaceVisible);
  return (
    <Reveal visible={visible} from={{ y: 24 }} as="footer" className="dashboard-footer">
      <ControlBarContainer />
    </Reveal>
  );
}
