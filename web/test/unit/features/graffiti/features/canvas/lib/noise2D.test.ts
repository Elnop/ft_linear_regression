import { expect, test } from 'vitest';
import { noise2D } from '@/features/graffiti/features/canvas/lib/noise2D.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

test('noise2D is a function of the seed and the position', () => {
  const noise = noise2D(9);
  const grid = Array.from({ length: 100 }, (_, i) =>
    noise((i % 10) * 0.7 - 2, Math.floor(i / 10) * 0.45),
  );
  expect(fingerprint(grid)).toBe('c411723f-886ac051');
  expect(noise2D(9)(1.5, 2.5)).toBe(noise(1.5, 2.5));
});
