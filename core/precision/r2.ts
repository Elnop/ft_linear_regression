import type { Sample, Thetas } from '../types/CoreTypes.ts';
import { sumOfSquaredErrors } from '../cost/errors/sumOfSquaredErrors.ts';
import { mean } from './mean.ts';

export function r2(data: Sample[], thetas: Thetas): number {
	const prices = data.map(({ price }) => price);
	const meanPrice = mean(prices);
	const totalSumOfSquares = prices.reduce((sum, price) => sum + (price - meanPrice) ** 2, 0);
	const residualSumOfSquares = sumOfSquaredErrors(data, thetas);
	if (totalSumOfSquares === 0) return residualSumOfSquares === 0 ? 1 : 0;
	return 1 - residualSumOfSquares / totalSumOfSquares;
}
