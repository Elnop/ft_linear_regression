import { usePrediction } from '@/features/dashboard/shared/features/dashboard-state/hooks/usePrediction.ts';
import { PredictPanel } from '@/features/dashboard/features/prediction/components/presenters/PredictPanel.tsx';
import { predictionActions } from '@/features/dashboard/shared/features/dashboard-state/stores/predictionStore.ts';
import { useKm } from '@/features/dashboard/shared/features/dashboard-state/hooks/useKm.ts';

export function PredictPanelContainer() {
  const km = useKm();
  const { invalid, outOfRange, price } = usePrediction();
  return (
    <PredictPanel
      value={km}
      onChange={predictionActions.setKm}
      invalid={invalid}
      outOfRange={outOfRange}
      price={price}
    />
  );
}
