import { hasDiverged } from '../guards/hasDiverged.ts';
import { cost } from '../metrics/cost.ts';
import { computeScale } from '../scaling/computeScale.ts';
import { denormalizeThetas } from '../scaling/denormalizeThetas.ts';
import { normalizeSamples } from '../scaling/normalizeSamples.ts';
import { gradientStep } from './gradientStep.ts';
import type { Sample, Thetas, TrainOptions, TrainStep } from '../types/CoreTypes.ts';

export function* trainSteps(data: Sample[], options: TrainOptions): Generator<TrainStep> {
	const { learningRate, iterations } = options;
	if (data.length === 0) throw new Error('cannot train on an empty dataset');
	if (!(learningRate > 0) || !Number.isFinite(learningRate)) {
		throw new Error('learning rate must be a positive number');
	}
	if (!Number.isInteger(iterations) || iterations < 0) {
		throw new Error('iterations must be a non-negative integer');
	}

	const scale = computeScale(data.map((sample) => sample.km));
	const trainingData = normalizeSamples(data, scale);

	let thetas: Thetas = { theta0: 0, theta1: 0 };
	for (let iteration = 0; iteration <= iterations; iteration++) {
		if (iteration > 0) thetas = gradientStep(trainingData, thetas, learningRate);
		const raw = denormalizeThetas(thetas, scale);
		const step = { iteration, ...raw, cost: cost(data, raw) };
		yield step;
		if (hasDiverged(step)) return;
	}
}
