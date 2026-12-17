import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

export function formatLearningRate(value: number, language: string): string {
	return formatNumber(value, language, 2);
}
