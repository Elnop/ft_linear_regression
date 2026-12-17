import type { Scale, Thetas } from '../types/CoreTypes.ts';

export function denormalizeThetas(thetas: Thetas, scale: Scale): Thetas {
	return {
		theta0: thetas.theta0 - (thetas.theta1 * scale.mean) / scale.std,
		theta1: thetas.theta1 / scale.std,
	};
}
