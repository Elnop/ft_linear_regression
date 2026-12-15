import { expect, test, vi } from 'vitest';
import { gaussian } from '@/features/graffiti/shared/features/random/lib/gaussian.ts';
import { seededRandom } from '@test-support/seededRandom.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

function draw(count: number, next: () => number) {
  return Array.from({ length: count }, next);
}

test('gaussian draws two samples per value', () => {
  const generator = seededRandom(3);
  const calls = vi.fn<() => number>(generator);
  const values = draw(32, () => gaussian(calls));
  expect(calls).toHaveBeenCalledTimes(64);
  expect(fingerprint(values)).toBe('7a45a635-e285975f');
});
