import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import type { CostPoint } from '@/shared/features/regression/RegressionTypes.ts';

export function useCostText(history: CostPoint[]): {
	cost: string;
	iterations: number;
	iterationsText: string;
} {
	const { t, i18n } = useTranslation('dashboard');
	const last = history[history.length - 1];
	const iterations = last?.iteration ?? 0;
	return {
		cost: last ? formatNumber(last.cost, i18n.language) : t('readout.empty'),
		iterations,
		iterationsText: formatNumber(iterations, i18n.language),
	};
}
