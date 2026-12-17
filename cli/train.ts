import { DEFAULT_TRAIN } from '../core/configs/TrainingConfig.ts';
import { cost } from '../core/cost/cost.ts';
import { hasDiverged } from '../core/guards/hasDiverged.ts';
import { trainSteps } from '../core/training/trainSteps.ts';
import type { TrainStep } from '../core/types/CoreTypes.ts';
import { parseCli } from './parseCli.ts';
import { loadDataset } from './loadDataset.ts';
import { writeModel } from './model.ts';
import { errorMessage, fail } from './process.ts';

const USAGE = `Usage: npm run train -- [dataset.csv] [--lr <rate>] [--iterations <n>]

  dataset.csv       km,price CSV file (default: data.csv)
  --lr <rate>       learning rate, > 0 (default: ${DEFAULT_TRAIN.learningRate})
  --iterations <n>  number of gradient descent steps (default: ${DEFAULT_TRAIN.iterations})
  -h, --help        show this help`;

function parseLearningRate(text: string): number {
	const value = Number(text);
	if (text.trim() === '' || !Number.isFinite(value) || value <= 0) {
		fail(`--lr must be a positive number, got "${text}"`);
	}
	return value;
}

function parseIterations(text: string): number {
	if (!/^\d+$/u.test(text)) fail(`--iterations must be a non-negative integer, got "${text}"`);
	const value = Number(text);
	if (!Number.isSafeInteger(value)) fail(`--iterations is too large: "${text}"`);
	return value;
}

const { values, datasetPath } = parseCli(USAGE, {
	lr: { type: 'string', default: String(DEFAULT_TRAIN.learningRate) },
	iterations: { type: 'string', default: String(DEFAULT_TRAIN.iterations) },
});
const learningRate = parseLearningRate(values.lr);
const iterations = parseIterations(values.iterations);
const data = loadDataset(datasetPath);

console.log(`Dataset: ${datasetPath} (${data.length} samples)`);
console.log(`Training: lr=${learningRate}, iterations=${iterations}`);

let last: TrainStep | undefined;
try {
	for (const step of trainSteps(data, { learningRate, iterations })) last = step;
} catch (error) {
	fail(errorMessage(error));
}

if (!last || hasDiverged(last, cost(data, last))) {
	fail(
		`training diverged at iteration ${last?.iteration ?? 0}, model not saved (try a smaller --lr)`,
	);
}

console.log(`Done: theta0=${last.theta0}  theta1=${last.theta1}`);

writeModel(last);
console.log('Saved to model.json');
