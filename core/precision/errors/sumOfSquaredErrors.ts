import type { Sample, Thetas } from '../../types/CoreTypes.ts';
import { errors } from './errors.ts';

export function sumOfSquaredErrors(data: Sample[], thetas: Thetas): number {
	return errors(data, thetas).reduce((sum, error) => sum + error * error, 0);
}
