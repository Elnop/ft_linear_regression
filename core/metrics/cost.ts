import type { Sample, Thetas } from '../types/CoreTypes.ts';
import { sumOfSquaredErrors } from './errors/sumOfSquaredErrors.ts';

export function cost(data: Sample[], thetas: Thetas): number {
	return sumOfSquaredErrors(data, thetas) / (2 * data.length);
}
