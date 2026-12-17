import type { Sample, Thetas } from '../types/CoreTypes.ts';
import { errors } from './errors/errors.ts';
import { mean } from './mean.ts';

export function mae(data: Sample[], thetas: Thetas): number {
	return mean(errors(data, thetas).map(Math.abs));
}
