import { expect, test } from 'vitest';
import { titleLayout } from '@/shared/features/scene/lib/titleLayout.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

const CASES: [width: number, height: number, padding: number, chartTop: number, rem: number][] = [
  [1920, 1080, 44, 280, 16],
  [1280, 800, 38, 208, 16],
  [1100, 700, 33, 182, 20],
  [600, 900, 18, 234, 16],
  [380, 640, 16, 166, 16],
];

test('the title fits on one line when there is room and on two otherwise', () => {
  expect(
    titleLayout({ width: 1920, height: 1080, padding: 44, chartTop: 280, rem: 16 }).lines,
  ).toHaveLength(1);
  expect(
    titleLayout({ width: 600, height: 900, padding: 18, chartTop: 234, rem: 16 }).lines,
  ).toHaveLength(2);
});

test('the layout is the same as before for every viewport', () => {
  expect(
    fingerprint(
      CASES.map(([width, height, padding, chartTop, rem]) =>
        titleLayout({ width, height, padding, chartTop, rem }),
      ),
    ),
  ).toBe('9b7138a2-797dcff3');
});
