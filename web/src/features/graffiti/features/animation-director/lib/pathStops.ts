import type { PathStop } from '@/features/graffiti/features/animation-director/types/NozzleTypes.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

export function pathStops(
  length: number,
  hesitations: number | undefined,
  random: RandomGenerator,
): PathStop[] {
  const count = hesitations ?? Math.max(1, Math.round((length / 380) * (0.7 + 0.6 * random())));
  return Array.from({ length: count }, (_, k) => ({
    at: length * (0.1 + (0.8 * (k + 0.2 + 0.6 * random())) / count),
    spread: 12 + 30 * random(),
    depth: 0.55 + 0.25 * random(),
  }));
}
