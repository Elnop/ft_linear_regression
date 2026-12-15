import { expect, test } from 'vitest';
import { mulberry32 } from '@/features/graffiti/shared/features/random/lib/mulberry32.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

function draw(count: number, next: () => number) {
  return Array.from({ length: count }, next);
}

test('mulberry32 gives the same sequence for the same seed', () => {
  expect(fingerprint(draw(64, mulberry32(42)))).toBe('849f2e97-a0911171');
  expect(draw(16, mulberry32(7))).toStrictEqual(draw(16, mulberry32(7)));
  expect(draw(4, mulberry32(7))).not.toStrictEqual(draw(4, mulberry32(8)));
});
