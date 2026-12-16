import { expect, test } from 'vitest';
import { wallAxesLabelValues } from '@/features/dashboard/features/views/lib/wallAxesLabelValues.ts';

test('formats the domain bounds as ticks', () => {
	expect(
		wallAxesLabelValues({ kmMin: 0, kmMax: 300_000, priceMin: 0, priceMax: 12_000 }),
	).toStrictEqual({ priceMin: '0', priceMax: '12k', kmMin: '0', kmMax: '300k' });
});

test('rounds bounds to the nearest thousand', () => {
	expect(
		wallAxesLabelValues({ kmMin: 0, kmMax: 49_600, priceMin: 500, priceMax: 8_400 }),
	).toStrictEqual({ priceMin: '1k', priceMax: '8k', kmMin: '0', kmMax: '50k' });
});
