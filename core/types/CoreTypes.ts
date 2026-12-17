export type Sample = { km: number; price: number };

export type DatasetSample = Sample & { line: number };

export type Thetas = { theta0: number; theta1: number };

export type TrainOptions = {
	learningRate: number;
	iterations: number;
};

export type TrainStep = Thetas & { iteration: number };

export type Scale = { mean: number; std: number };

export type Metrics = { r2: number; rmse: number };
