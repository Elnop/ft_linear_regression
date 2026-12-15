import { smoothstep } from '@/features/graffiti/shared/features/easing/smoothstep.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

export function noise1D(random: RandomGenerator, knots = 64): (x: number) => number {
  const values = Array.from({ length: knots }, () => random() * 2 - 1);
  return (x: number) => {
    const cell = Math.floor(x);
    const fraction = x - cell;
    const left = values[((cell % knots) + knots) % knots];
    const right = values[(((cell + 1) % knots) + knots) % knots];
    return left + (right - left) * smoothstep(fraction);
  };
}
