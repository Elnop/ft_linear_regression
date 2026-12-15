import { expect, test, vi } from 'vitest';
import { randomSeed } from '@/features/graffiti/features/animation-director/lib/randomSeed.ts';

test('randomSeed reads Math.random once', () => {
  const random = vi.spyOn(Math, 'random').mockReturnValue(0.25);
  expect(randomSeed()).toBe(2 ** 30);
  expect(random).toHaveBeenCalledTimes(1);
});
