import { seedFrom } from '@/features/graffiti/features/animation-director/lib/seedFrom.ts';

export function randomSeed(): number {
  return seedFrom(Math.random);
}
