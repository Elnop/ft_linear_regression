import { hasFiniteThetas } from '@core/guards/hasFiniteThetas.ts';
import type { Sample, TrainStep } from '@core/types/CoreTypes.ts';
import type { Training } from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';
import { cost } from '@/shared/features/cost/cost.ts';
import type { CostPoint } from '@/shared/features/regression/RegressionTypes.ts';

const DENSE_HISTORY_UNTIL = 64;

function nextHistorySample(iteration: number) {
	return Math.ceil(iteration * 1.05);
}

function nextPass(iteration: number) {
	return Math.max(1, iteration * 2);
}

export class TrainingRecorder {
	private readonly data: Sample[];
	private readonly steps: TrainStep[] = [];
	private readonly history: CostPoint[] = [];
	private last: { step: TrainStep; cost: number } | null = null;
	private firstCost = Infinity;
	private nonFinite = false;
	private passAt = 0;
	private sampleAt = 0;

	constructor(data: Sample[]) {
		this.data = data;
	}

	record(step: TrainStep): boolean {
		const stepCost = cost(this.data, step);
		if (!hasFiniteThetas(step) || !Number.isFinite(stepCost)) {
			this.nonFinite = true;
			return false;
		}
		if (step.iteration === 0) this.firstCost = stepCost;
		if (step.iteration <= DENSE_HISTORY_UNTIL || step.iteration >= this.sampleAt) {
			this.history.push({ iteration: step.iteration, cost: stepCost });
			this.sampleAt = nextHistorySample(step.iteration);
		}
		if (step.iteration === this.passAt) {
			this.steps.push(step);
			this.passAt = nextPass(this.passAt);
		}
		this.last = { step, cost: stepCost };
		return true;
	}

	finish(): Training {
		const { last } = this;
		if (!last) throw new Error('training produced no step');
		const { step, cost: lastCost } = last;
		if (this.history.at(-1)?.iteration !== step.iteration) {
			this.history.push({ iteration: step.iteration, cost: lastCost });
		}
		if (this.steps.at(-1)?.iteration !== step.iteration) this.steps.push(step);
		const diverged = this.nonFinite || lastCost > this.firstCost;
		return { steps: this.steps, history: this.history, diverged };
	}
}
