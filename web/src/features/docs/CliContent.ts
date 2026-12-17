import { figures } from '@/features/docs/lib/figures.ts';

const FIGURES = figures();

const { descent } = FIGURES;

export const CLI = `$ npm run train
Dataset: data.csv (${FIGURES.sampleCount} samples)
Training: lr=${FIGURES.learningRate}, iterations=${FIGURES.iterations}
Done: theta0=${descent.theta0}  theta1=${descent.theta1}
Saved to model.json

$ npm run predict
Mileage (km): ${FIGURES.exampleMileage}
Estimated price: ${FIGURES.examplePrice.toFixed(2)}

$ npm run precision
R²:   ${FIGURES.r2.toFixed(4)}
RMSE: ${FIGURES.rmse.toFixed(2)}

$ npm run train -- data.csv --lr ${FIGURES.divergentLearningRate}
Error: training diverged at iteration ${
	FIGURES.divergenceIteration
}, model not saved (try a smaller --lr)`;
