import type { DatasetSample, Metrics, Thetas } from '@core/types/CoreTypes.ts';

export type CostPoint = { iteration: number; cost: number };

export type RegressionState = {
	samples: DatasetSample[];
	thetas: Thetas | null;
	iteration: number | null;
	metrics: Metrics | null;
	costHistory: CostPoint[];
	diverged: boolean;
};

export type RegressionSnapshot = {
	thetas: Thetas;
	iteration: number;
	metrics: Metrics;
	history: CostPoint[];
};

export type RegressionActions = {
	reset: () => void;
	show: (snapshot: RegressionSnapshot) => void;
	restart: () => void;
	finish: (diverged: boolean) => void;
};

export type TrainingOptionsState = {
	learningRate: number;
	setLearningRate: (learningRate: number) => void;
};
