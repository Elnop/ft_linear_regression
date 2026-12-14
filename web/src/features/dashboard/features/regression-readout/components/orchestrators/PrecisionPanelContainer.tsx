import { PrecisionPanel } from '@/features/dashboard/features/regression-readout/components/presenters/PrecisionPanel.tsx';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';

export function PrecisionPanelContainer() {
  const metrics = useRegression((state) => state.metrics);
  return (
    <PrecisionPanel
      r2={metrics?.r2 ?? null}
      rmse={metrics?.rmse ?? null}
      mae={metrics?.mae ?? null}
    />
  );
}
