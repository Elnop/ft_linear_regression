import { DEFAULT_TRAIN } from '@core/configs/TrainingConfig.ts';
import { gradientStep } from '@core/training/gradientStep.ts';
import { maxStableLearningRate } from '@core/guards/maxStableLearningRate.ts';
import { cost } from '@core/metrics/cost.ts';
import { computeScale } from '@core/scaling/computeScale.ts';
import { normalizeSamples } from '@core/scaling/normalizeSamples.ts';
import type { Sample, Scale, Thetas } from '@core/types/CoreTypes.ts';
import type { DocFigures } from '@/features/docs/DocsTypes.ts';

function normalizedDescent(samples: Sample[], scale: Scale): Thetas {
	const normalized = normalizeSamples(samples, scale);
	let thetas: Thetas = { theta0: 0, theta1: 0 };
	for (let iteration = 0; iteration < DEFAULT_TRAIN.iterations; iteration += 1) {
		thetas = gradientStep(normalized, thetas, DEFAULT_TRAIN.learningRate);
	}
	return thetas;
}

export function normalizedFigures(
	samples: Sample[],
): Pick<
	DocFigures,
	'scale' | 'firstNormalizedKm' | 'initialCost' | 'normalizedDescent' | 'stableLearningRate'
> {
	const scale = computeScale(samples.map((sample) => sample.km));
	return {
		scale,
		firstNormalizedKm: normalizeSamples(samples, scale)[0]?.km ?? Number.NaN,
		initialCost: cost(samples, { theta0: 0, theta1: 0 }),
		normalizedDescent: normalizedDescent(samples, scale),
		stableLearningRate: maxStableLearningRate(samples),
	};
}
