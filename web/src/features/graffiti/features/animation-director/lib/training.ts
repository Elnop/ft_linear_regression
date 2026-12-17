import { mae } from '@core/metrics/mae.ts';
import { r2 } from '@core/metrics/r2.ts';
import { rmse } from '@core/metrics/rmse.ts';
import { trainSteps } from '@core/training/trainSteps.ts';
import type { Sample, TrainOptions } from '@core/types/CoreTypes.ts';
import { TrainingRecorder } from '@/features/graffiti/features/animation-director/lib/TrainingRecorder.ts';
import type { Training } from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';
import type { RegressionSnapshot } from '@/shared/features/regression/RegressionTypes.ts';

export function runTraining(data: Sample[], options: TrainOptions): Training {
	const recorder = new TrainingRecorder();
	for (const step of trainSteps(data, options)) {
		if (!recorder.record(step)) break;
	}
	return recorder.finish();
}

export function stepAt(data: Sample[], plan: Training, pass: number): RegressionSnapshot {
	const step = plan.steps[pass];
	return {
		thetas: step,
		iteration: step.iteration,
		metrics: { r2: r2(data, step), rmse: rmse(data, step), mae: mae(data, step) },
		history: plan.history.filter((point) => point.iteration <= step.iteration),
	};
}

export function isFinalPass(plan: Training, pass: number): boolean {
	return pass === plan.steps.length - 1 && !plan.diverged;
}
