import type { Scale } from '../types/CoreTypes.ts';

export function computeScale(values: number[]): Scale {
	if (values.length === 0) throw new Error('cannot compute a scale on an empty set');
	const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
	const variance =
		values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
	const std = Math.sqrt(variance);
	if (std === 0) throw new Error('cannot normalize: all mileages are identical');
	return { mean, std };
}
