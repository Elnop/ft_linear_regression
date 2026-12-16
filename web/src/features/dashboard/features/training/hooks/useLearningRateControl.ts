import { useTranslation } from 'react-i18next';
import { formatLearningRate } from '@/features/dashboard/features/training/lib/formatLearningRate.ts';
import { useTrainingOptions } from '@/features/dashboard/features/training/hooks/useTrainingOptions.ts';
import { useWarn } from '@/features/dashboard/features/training/hooks/useWarn.ts';

export function useLearningRateControl() {
	const { i18n } = useTranslation('dashboard');
	const value = useTrainingOptions((state) => state.learningRate);
	const onChange = useTrainingOptions((state) => state.setLearningRate);
	const warn = useWarn();
	return { value, valueText: formatLearningRate(value, i18n.language), onChange, warn };
}
