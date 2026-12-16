import { formatTick } from '@/features/dashboard/features/views/lib/ticks.ts';
import type { ChartDomain } from '@/shared/features/scene/types/ChartTypes.ts';

export function wallAxesLabelValues(domain: ChartDomain): {
	priceMin: string;
	priceMax: string;
	kmMin: string;
	kmMax: string;
} {
	return {
		priceMin: formatTick(domain.priceMin),
		priceMax: formatTick(domain.priceMax),
		kmMin: formatTick(domain.kmMin),
		kmMax: formatTick(domain.kmMax),
	};
}
