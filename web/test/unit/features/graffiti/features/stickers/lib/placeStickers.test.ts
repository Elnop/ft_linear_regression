import { expect, test } from 'vitest';
import { placeStickers } from '@/features/graffiti/features/stickers/lib/placeStickers.ts';
import { fixedScene } from '@test-support/fixedScene.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

test('a wide scene gets both clusters and the title sticker', () => {
  const placed = placeStickers(fixedScene(1920, true));
  expect(placed).toHaveLength(9);
  expect(fingerprint(placed)).toBe('34e18891-aee6f920');
});

test('a narrow scene has no title sticker', () => {
  const placed = placeStickers(fixedScene(700, false));
  expect(placed).toHaveLength(8);
  expect(fingerprint(placed)).toBe('b411ddcf-e9266622');
});

test('a wide scene without room after the title has no title sticker', () => {
  const placed = placeStickers(fixedScene(1000, true));
  expect(placed).toHaveLength(8);
  expect(fingerprint(placed)).toBe('2e210396-c5d5a0ab');
});
