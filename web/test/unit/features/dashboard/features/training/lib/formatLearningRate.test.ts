import { expect, test } from 'vitest';
import { formatLearningRate } from '@/features/dashboard/features/training/lib/formatLearningRate.ts';

test('writes two decimals with the separator of the language', () => {
	expect(formatLearningRate(0.1, 'fr')).toBe('0,10');
	expect(formatLearningRate(0.1, 'en')).toBe('0.10');
	expect(formatLearningRate(3, 'fr')).toBe('3,00');
});
