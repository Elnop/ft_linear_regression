import type { Sample, Thetas, Scale } from './types/CoreTypes.ts';

export function computeScale(values: number[]): Scale {
	if (values.length === 0) throw new Error('cannot compute a scale on an empty set');
	const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
	const variance =
		values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
	const std = Math.sqrt(variance);
	if (std === 0) throw new Error('cannot normalize: all mileages are identical');
	return { mean, std };
}

export function normalizeSamples(data: Sample[], scale: Scale): Sample[] {
	return data.map(({ km, price }) => ({ km: (km - scale.mean) / scale.std, price }));
}

export function denormalizeThetas(thetas: Thetas, scale: Scale): Thetas {
	return {
		theta0: thetas.theta0 - (thetas.theta1 * scale.mean) / scale.std,
		theta1: thetas.theta1 / scale.std,
	};
}
