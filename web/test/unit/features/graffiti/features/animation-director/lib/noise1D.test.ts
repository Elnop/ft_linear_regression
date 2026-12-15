import { expect, test, vi } from 'vitest';
import { noise1D } from '@/features/graffiti/features/animation-director/lib/noise1D.ts';
import { seededRandom } from '@test-support/seededRandom.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

test('noise1D wraps around its knots and draws one value per knot', () => {
  const calls = vi.fn<() => number>(seededRandom(5));
  const noise = noise1D(calls, 16);
  expect(calls).toHaveBeenCalledTimes(16);
  const samples = Array.from({ length: 80 }, (_, i) => noise(i * 0.37 - 5));
  expect(fingerprint(samples)).toBe('ad546750-7364a74c');
  expect(noise(3)).toBe(noise(19));
});
