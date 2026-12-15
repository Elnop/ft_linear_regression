import { ControlBar } from '@/features/dashboard/features/training/components/presenters/ControlBar.tsx';
import { useLearningRateControl } from '@/features/dashboard/features/training/hooks/useLearningRateControl.ts';
import { useTrainingControl } from '@/features/dashboard/features/training/hooks/useTrainingControl.ts';
import { selectIntro } from '@/features/dashboard/shared/features/dashboard-state/lib/animationPlaybackSelectors.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';

export function ControlBarContainer() {
  const intro = useAnimationPlayback(selectIntro);
  const training = useTrainingControl();
  const learningRate = useLearningRateControl();
  return <ControlBar disabled={intro} training={training} learningRate={learningRate} />;
}
