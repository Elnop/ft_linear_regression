import { expect, test } from 'vitest';
import { peelGeometry, tornEdge } from '@/features/graffiti/features/stickers/lib/damage.ts';
import type { Corner } from '@/features/graffiti/features/stickers/StickersTypes.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

const CORNERS: Corner[] = ['topLeft', 'topRight', 'bottomRight', 'bottomLeft'];

test('a peel cuts one corner out of the kept polygon', () => {
  const peel = peelGeometry(120, 80, ['topRight', 0.3]);
  expect(peel).toStrictEqual({
    keep: '0.0,0.0 96.0,0.0 120.0,24.0 120.0,80.0 0.0,80.0',
    cut: '96.0,0.0 120.0,0.0 120.0,24.0',
    matrix: 'matrix(0 1 1 0 96 -96)',
  });
});

test('every corner and size peels the same way as before', () => {
  const peels = CORNERS.flatMap((corner) =>
    [0.1, 0.3, 0.45].map((fraction) => peelGeometry(190, 96, [corner, fraction])),
  );
  expect(fingerprint(peels)).toBe('1eafeea-2545a45e');
});

test('a torn edge always runs from above the top to below the bottom', () => {
  const points = tornEdge({ width: 160, height: 120, x: 0.72 * 160, seed: 14 }).split(' ');
  expect(points).toHaveLength(17);
  expect(points[0]).toBe('-1.0,-1.0');
  expect(points[1]).toMatch(/,-1\.0$/u);
  expect(points[15]).toMatch(/,121\.0$/u);
  expect(points[16]).toBe('-1.0,121.0');
});

test('a torn edge is the same for the same seed', () => {
  const edges = [
    tornEdge({ width: 160, height: 120, x: 115.2, seed: 14 }),
    tornEdge({ width: 160, height: 120, x: 115.2, seed: 15, inset: 19.2 }),
    tornEdge({ width: 190, height: 96, x: 129.2, seed: 5 }),
    tornEdge({ width: 190, height: 96, x: 129.2, seed: 6, inset: 22.8 }),
  ];
  expect(fingerprint(edges)).toBe('34ab373d-3af6d925');
});
