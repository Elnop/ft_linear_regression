import type { CostPoint, TrainStep } from '@core/types/CoreTypes.ts';
import { hasDiverged } from '@core/hasDiverged.ts';
import type { Training } from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';

const DENSE_HISTORY_UNTIL = 64;

function nextHistorySample(iteration: number) {
  return Math.ceil(iteration * 1.05);
}

function nextPass(iteration: number) {
  return Math.max(1, iteration * 2);
}

export class TrainingRecorder {
  private readonly steps: TrainStep[] = [];
  private readonly history: CostPoint[] = [];
  private last: TrainStep | null = null;
  private firstCost = Infinity;
  private nonFinite = false;
  private passAt = 0;
  private sampleAt = 0;

  record(step: TrainStep): boolean {
    if (hasDiverged(step)) {
      this.nonFinite = true;
      return false;
    }
    if (step.iteration === 0) this.firstCost = step.cost;
    if (
      (step.iteration <= DENSE_HISTORY_UNTIL || step.iteration >= this.sampleAt) &&
      Number.isFinite(step.cost)
    ) {
      this.history.push({ iteration: step.iteration, cost: step.cost });
      this.sampleAt = nextHistorySample(step.iteration);
    }
    if (step.iteration === this.passAt) {
      this.steps.push(step);
      this.passAt = nextPass(this.passAt);
    }
    this.last = step;
    return true;
  }

  finish(): Training {
    const { last } = this;
    if (!last) throw new Error('training produced no step');
    if (Number.isFinite(last.cost) && this.history.at(-1)?.iteration !== last.iteration) {
      this.history.push({ iteration: last.iteration, cost: last.cost });
    }
    if (this.steps.at(-1)?.iteration !== last.iteration) this.steps.push(last);
    const diverged = this.nonFinite || last.cost > this.firstCost;
    return { steps: this.steps, history: this.history, diverged };
  }
}
