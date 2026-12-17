import { estimatePrice } from '../../model/estimatePrice.ts';
import type { Sample, Thetas } from '../../types/CoreTypes.ts';

export function errors(data: Sample[], thetas: Thetas): number[] {
	return data.map(({ km, price }) => estimatePrice(thetas, km) - price);
}
