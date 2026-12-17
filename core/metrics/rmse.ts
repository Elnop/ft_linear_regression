import type { Sample, Thetas } from '../types/CoreTypes.ts';
import { sumOfSquaredErrors } from './errors/sumOfSquaredErrors.ts';

export function rmse(data: Sample[], thetas: Thetas): number {
	return Math.sqrt(sumOfSquaredErrors(data, thetas) / data.length);
}
