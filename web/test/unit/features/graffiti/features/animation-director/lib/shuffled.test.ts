import { expect, test, vi } from 'vitest';
import { shuffled } from '@/features/graffiti/features/animation-director/lib/shuffled.ts';
import { seededRandom } from '@test-support/seededRandom.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

test('shuffled permutes every index with count minus one draws', () => {
  const random = vi.spyOn(Math, 'random').mockImplementation(seededRandom(11));
  const order = shuffled(40);
  expect(random).toHaveBeenCalledTimes(39);
  expect([...order].toSorted((a, b) => a - b)).toStrictEqual(
    Array.from({ length: 40 }, (_, i) => i),
  );
  expect(fingerprint(order)).toBe('d09b4505-5870998a');
});
