import { useTranslation } from 'react-i18next';
import { formatLearningRate } from '@/features/dashboard/features/training/formatLearningRate.ts';
import { useTrainingOptions } from '@/features/dashboard/features/training/hooks/useTrainingOptions.ts';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';

export function useLearningRateControl() {
	const { i18n } = useTranslation('dashboard');
	const value = useTrainingOptions((state) => state.learningRate);
	const onChange = useTrainingOptions((state) => state.setLearningRate);
	const warn = useRegression((state) => state.diverged);
	return { value, valueText: formatLearningRate(value, i18n.language), onChange, warn };
}
