import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

export function gaussian(random: RandomGenerator): number {
  const radiusSample = 1 - random();
  const angleSample = random();
  return Math.sqrt(-2 * Math.log(radiusSample)) * Math.cos(2 * Math.PI * angleSample);
}
