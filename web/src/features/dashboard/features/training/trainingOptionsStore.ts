import { createStore } from 'zustand/vanilla';
import { DEFAULT_TRAIN } from '@core/configs/TrainingConfig.ts';
import type { TrainingOptionsState } from '@/shared/features/regression/RegressionTypes.ts';

export const trainingOptionsStore = createStore<TrainingOptionsState>()((set) => ({
	learningRate: DEFAULT_TRAIN.learningRate,
	setLearningRate: (learningRate) => set({ learningRate }),
}));
