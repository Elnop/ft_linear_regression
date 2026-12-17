import { sumOfSquaredErrors } from '@core/precision/errors/sumOfSquaredErrors.ts';
import type { Sample, Thetas } from '@core/types/CoreTypes.ts';

export function cost(data: Sample[], thetas: Thetas): number {
	return sumOfSquaredErrors(data, thetas) / (2 * data.length);
}
