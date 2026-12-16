import { useTranslation } from 'react-i18next';
import { displayableEstimate } from '@/features/dashboard/shared/features/dashboard-state/lib/displayableEstimate.ts';
import { selectUsableThetas } from '@/features/dashboard/shared/features/dashboard-state/lib/selectUsableThetas.ts';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import type { DatasetRowText } from '@/features/dashboard/features/views/types/DatasetPanelTypes.ts';

export function useDatasetRows(): DatasetRowText[] {
	const { i18n } = useTranslation('dashboard');
	const thetas = useRegression(selectUsableThetas);
	const samples = useRegression((state) => state.samples);
	return samples.map((sample) => {
		const estimate = displayableEstimate(thetas, sample.km);
		return {
			line: sample.line,
			km: formatNumber(sample.km, i18n.language),
			price: formatNumber(sample.price, i18n.language),
			estimate: formatNumber(estimate, i18n.language),
			gap: formatNumber(estimate === null ? null : sample.price - estimate, i18n.language),
		};
	});
}
