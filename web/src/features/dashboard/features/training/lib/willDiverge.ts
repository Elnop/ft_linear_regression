import { maxStableLearningRate } from '@core/guards/maxStableLearningRate.ts';
import { DATA } from '@/shared/features/regression/configs/DatasetConfig.ts';

const DIVERGENCE_LEARNING_RATE = maxStableLearningRate(DATA);

export function willDiverge(learningRate: number) {
	return learningRate >= DIVERGENCE_LEARNING_RATE;
}
