import { formatTick } from '@/features/dashboard/features/views/lib/ticks.ts';
import type { ChartDomain } from '@/shared/features/scene/types/ChartTypes.ts';

export function wallAxesLabel(domain: ChartDomain): string {
  return [
    `Graphe du prix (${formatTick(domain.priceMin)} à ${formatTick(domain.priceMax)} €)`,
    `en fonction du kilométrage (${formatTick(domain.kmMin)} à ${formatTick(domain.kmMax)} km)`,
  ].join(' ');
}
