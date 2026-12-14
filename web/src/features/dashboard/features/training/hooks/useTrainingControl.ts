import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';
import { useTrainingOptions } from '@/features/dashboard/features/training/hooks/useTrainingOptions.ts';

export function useTrainingControl() {
  const active = useAnimationPlayback((state) => state.trainingActive);
  const train = useAnimationPlayback((state) => state.train);
  const onReset = useAnimationPlayback((state) => state.replay);
  const learningRate = useTrainingOptions((state) => state.learningRate);
  return {
    active,
    onTrain: () => void train({ learningRate }).catch((error: unknown) => console.error(error)),
    onReset,
  };
}
