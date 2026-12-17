import { expect, test } from 'vitest';
import { cost } from '@/shared/features/cost/cost.ts';

const SAMPLES = [
	{ km: 1, price: 3 },
	{ km: 2, price: 5 },
	{ km: 3, price: 7 },
];

test('the cost of a perfect line is zero', () => {
	expect(cost(SAMPLES, { theta0: 1, theta1: 2 })).toBe(0);
});

test('the cost is half the mean of the squared errors', () => {
	expect(cost(SAMPLES, { theta0: 0, theta1: 0 })).toBe((9 + 25 + 49) / 6);
});
