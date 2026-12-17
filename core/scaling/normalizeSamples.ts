import type { Sample, Scale } from '../types/CoreTypes.ts';

export function normalizeSamples(data: Sample[], scale: Scale): Sample[] {
	return data.map(({ km, price }) => ({ km: (km - scale.mean) / scale.std, price }));
}
