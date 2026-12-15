import { displayableEstimate } from '@/features/dashboard/shared/features/dashboard-state/lib/displayableEstimate.ts';
import { selectUsableThetas } from '@/features/dashboard/shared/features/dashboard-state/lib/selectUsableThetas.ts';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';
import type { DatasetRow } from '@/features/dashboard/features/views/types/DatasetPanelTypes.ts';

export function useDatasetRows(): DatasetRow[] {
  const thetas = useRegression(selectUsableThetas);
  const samples = useRegression((state) => state.samples);
  return samples.map((sample) => ({
    ...sample,
    estimate: displayableEstimate(thetas, sample.km),
  }));
}
