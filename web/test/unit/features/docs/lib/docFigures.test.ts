import { expect, test } from 'vitest';
import raw from '@dataset?raw';
import { parseDataset } from '@core/dataset/parseDataset.ts';
import { docFigures } from '@/features/docs/lib/docFigures.ts';

const figures = docFigures(parseDataset(raw));

test('the figures of data.csv', () => {
	expect(figures.sampleCount).toBe(24);
	expect(figures.firstSamples[0]).toStrictEqual({ km: 240000, price: 3650, line: 2 });
	expect(figures.kmMin).toBe(22899);
	expect(figures.kmMax).toBe(240000);
	expect(figures.divergenceIteration).toBe(498);
	expect(figures.r2.toFixed(4)).toBe('0.7330');
	expect(figures.rmse.toFixed(2)).toBe('667.57');
	expect(figures.mae.toFixed(2)).toBe('557.84');
	expect(figures.examplePrice.toFixed(2)).toBe('6354.70');
	expect(figures.descent.cost.toFixed(2)).toBe('222822.62');
});

test('gradient descent lands on the least squares solution', () => {
	expect(Math.abs(figures.descent.theta0 - figures.leastSquares.theta0) < 1e-6).toBe(true);
	expect(Math.abs(figures.descent.theta1 - figures.leastSquares.theta1) < 1e-12).toBe(true);
});

test('the figures of the normalized space', () => {
	expect(figures.scale.mean).toBe(101066.25);
	expect(figures.scale.std.toFixed(2)).toBe('51565.19');
	expect(figures.firstNormalizedKm.toFixed(4)).toBe('2.6943');
	expect(figures.initialCost.toFixed(2)).toBe('20880519.29');
	expect(figures.normalizedDescent.theta0.toFixed(2)).toBe('6331.83');
	expect(figures.normalizedDescent.theta1.toFixed(2)).toBe('-1106.02');
	expect(figures.stableLearningRate.toFixed(6)).toBe('2.000000');
});

test('denormalizing the normalized descent gives the raw descent', () => {
	const { scale, normalizedDescent, descent } = figures;
	const theta1 = normalizedDescent.theta1 / scale.std;
	const theta0 = normalizedDescent.theta0 - (normalizedDescent.theta1 * scale.mean) / scale.std;
	expect(Math.abs(theta1 - descent.theta1) < 1e-6).toBe(true);
	expect(Math.abs(theta0 - descent.theta0) < 1e-6).toBe(true);
});
