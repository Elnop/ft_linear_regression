import { useTrainingOptions } from '@/features/dashboard/features/training/hooks/useTrainingOptions.ts';
import { useWarn } from '@/features/dashboard/features/training/hooks/useWarn.ts';

export function useLearningRateControl() {
  const value = useTrainingOptions((state) => state.learningRate);
  const onChange = useTrainingOptions((state) => state.setLearningRate);
  const warn = useWarn();
  return { value, onChange, warn };
}
