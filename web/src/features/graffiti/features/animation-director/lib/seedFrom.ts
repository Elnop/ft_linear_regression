import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

export function seedFrom(random: RandomGenerator): number {
  return (random() * 2 ** 32) >>> 0;
}
