import { expect, test } from 'vitest';
import { titleLetters } from '@/shared/features/scene/lib/titleLetters.ts';
import { fingerprint } from '@test-support/fingerprint.ts';
import { seededRandom } from '@test-support/seededRandom.ts';

const LAYOUT = {
  em: 40,
  lines: [
    { text: 'ft_linear_', x: 30, baseline: 90 },
    { text: 'regression', x: 30, baseline: 170 },
  ],
};

test('every character becomes its strokes and the last one is thicker', () => {
  const lines = titleLetters(LAYOUT, seededRandom(4));
  expect(lines).toHaveLength(2);
  expect(lines[0]).toHaveLength(10);
  expect(lines[1]).toHaveLength(10);
  expect(lines.flat(2).at(-1)?.thickness).toBe(1.4);
});

test('the letters are the same for the same random sequence', () => {
  expect(fingerprint(titleLetters(LAYOUT, seededRandom(4)))).toBe('4c0933a-6cbfb79');
  expect(
    fingerprint(
      titleLetters({ em: 1, lines: [{ text: 'regression', x: 0, baseline: 0 }] }, () => 0.5),
    ),
  ).toBe('8f6d7a02-5640bb5a');
});

test('each character draws three numbers', () => {
  let drawn = 0;
  titleLetters(LAYOUT, () => {
    drawn += 1;
    return 0.5;
  });
  expect(drawn).toBe(60);
});
