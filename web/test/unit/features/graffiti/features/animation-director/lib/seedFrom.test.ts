import { expect, test } from 'vitest';
import { seedFrom } from '@/features/graffiti/features/animation-director/lib/seedFrom.ts';
import { seededRandom } from '@test-support/seededRandom.ts';

test('seedFrom turns the next draw into an unsigned 32 bit integer', () => {
  expect(seedFrom(seededRandom(7))).toBe(50271532);
  expect(seedFrom(() => 0.5)).toBe(2 ** 31);
});
