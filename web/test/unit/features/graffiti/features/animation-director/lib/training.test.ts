import raw from '@dataset?raw';
import { expect, test } from 'vitest';
import { parseDataset } from '@core/dataset/parseDataset.ts';
import { fingerprint } from '@test-support/fingerprint.ts';
import {
	isFinalPass,
	runTraining,
	stepAt,
} from '@/features/graffiti/features/animation-director/lib/training.ts';

const data = parseDataset(raw);

test('paints iterations 0, 1, 2, 4… then the last one', () => {
	const plan = runTraining(data, { learningRate: 0.5, iterations: 10000 });
	expect(plan.steps.map((step) => step.iteration)).toStrictEqual([
		0, 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 10000,
	]);
	expect(plan.diverged).toBe(false);
	expect(isFinalPass(plan, plan.steps.length - 1)).toBe(true);
	expect(!isFinalPass(plan, 0)).toBe(true);
});

test('keeps a cost history sorted by iteration that ends on the last one', () => {
	const { history } = runTraining(data, { learningRate: 0.5, iterations: 10000 });
	expect(history.every((point, i) => i === 0 || point.iteration > history[i - 1].iteration)).toBe(
		true,
	);
	expect(history.at(-1)?.iteration).toBe(10000);
});

test('flags a divergent run and keeps only finite steps', () => {
	const plan = runTraining(data, { learningRate: 3, iterations: 10000 });
	expect(plan.diverged).toBe(true);
	expect(
		plan.steps.every((step) => Number.isFinite(step.theta0) && Number.isFinite(step.theta1)),
	).toBe(true);
	expect(plan.history.every((point) => Number.isFinite(point.cost))).toBe(true);
	expect(!isFinalPass(plan, plan.steps.length - 1)).toBe(true);
});

test('a snapshot only carries the history up to its pass', () => {
	const plan = runTraining(data, { learningRate: 0.5, iterations: 10000 });
	const snapshot = stepAt(data, plan, 3);
	expect(snapshot.iteration).toBe(4);
	expect(snapshot.history.every((point) => point.iteration <= 4)).toBe(true);
});

test('a training run keeps the same steps and history', () => {
	const runs = [
		{ learningRate: 0.5, iterations: 10000 },
		{ learningRate: 3, iterations: 10000 },
		{ learningRate: 0.05, iterations: 777 },
		{ learningRate: 0.5, iterations: 0 },
	].map((options) => runTraining(data, options));
	expect(fingerprint(runs)).toBe('7b521d19-1d4dc631');
});

test('one step at learning rate 1 reaches the least squares line on standardized km', () => {
	const plan = runTraining(data, { learningRate: 1, iterations: 1 });
	const meanKm = data.reduce((sum, sample) => sum + sample.km, 0) / data.length;
	const meanPrice = data.reduce((sum, sample) => sum + sample.price, 0) / data.length;
	const covariance = data.reduce(
		(sum, sample) => sum + (sample.km - meanKm) * (sample.price - meanPrice),
		0,
	);
	const variance = data.reduce((sum, sample) => sum + (sample.km - meanKm) ** 2, 0);
	const last = plan.steps.at(-1);
	expect(last?.theta1).toBeCloseTo(covariance / variance, 12);
	expect(last?.theta0).toBeCloseTo(meanPrice - (covariance / variance) * meanKm, 6);
});

test('refuses to train when every mileage is identical', () => {
	const identical = [
		{ km: 5, price: 1, line: 2 },
		{ km: 5, price: 2, line: 3 },
	];
	expect(() => runTraining(identical, { learningRate: 0.05, iterations: 10 })).toThrow(
		'all mileages are identical',
	);
});
