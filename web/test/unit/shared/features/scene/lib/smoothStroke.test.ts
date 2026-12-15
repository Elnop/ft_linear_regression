import { expect, test } from 'vitest';
import { smoothStroke } from '@/shared/features/scene/lib/smoothStroke.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

const KNOTS = [
  { x: 0, y: 0 },
  { x: 1.5, y: 2.25 },
  { x: 3, y: 1 },
  { x: 4.75, y: 3.5 },
  { x: 6, y: 0.5 },
];

test('fewer than three knots are returned untouched', () => {
  const knots = [KNOTS[0], KNOTS[1]];
  expect(smoothStroke(knots)).toBe(knots);
});

test('the curve passes through the first knot and ends on the last one', () => {
  const curve = smoothStroke(KNOTS);
  expect(curve).toHaveLength((KNOTS.length - 1) * 8 + 1);
  expect(curve[0]).toStrictEqual(KNOTS[0]);
  expect(curve.at(-1)).toBe(KNOTS.at(-1));
});

test('the Catmull-Rom points are the same as before', () => {
  expect(fingerprint(smoothStroke(KNOTS))).toBe('e677291f-9f5ccdc4');
  expect(fingerprint(smoothStroke(KNOTS, 5))).toBe('afc87a8c-bdc07f39');
});
