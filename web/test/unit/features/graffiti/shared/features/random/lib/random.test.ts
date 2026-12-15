import { expect, test, vi } from 'vitest';
import {
  gaussian,
  mulberry32,
  noise1D,
  noise2D,
  randomSeed,
  seedFrom,
  shuffled,
} from '@/features/graffiti/shared/features/random/lib/random.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

function draw(count: number, next: () => number) {
  return Array.from({ length: count }, next);
}

test('mulberry32 gives the same sequence for the same seed', () => {
  expect(fingerprint(draw(64, mulberry32(42)))).toBe('849f2e97-a0911171');
  expect(draw(16, mulberry32(7))).toStrictEqual(draw(16, mulberry32(7)));
  expect(draw(4, mulberry32(7))).not.toStrictEqual(draw(4, mulberry32(8)));
});

test('seedFrom turns the next draw into an unsigned 32 bit integer', () => {
  expect(seedFrom(mulberry32(7))).toBe(50271532);
  expect(seedFrom(() => 0.5)).toBe(2 ** 31);
});

test('randomSeed reads Math.random once', () => {
  const random = vi.spyOn(Math, 'random').mockReturnValue(0.25);
  expect(randomSeed()).toBe(2 ** 30);
  expect(random).toHaveBeenCalledTimes(1);
});

test('gaussian draws two samples per value', () => {
  const generator = mulberry32(3);
  const calls = vi.fn<() => number>(generator);
  const values = draw(32, () => gaussian(calls));
  expect(calls).toHaveBeenCalledTimes(64);
  expect(fingerprint(values)).toBe('7a45a635-e285975f');
});

test('noise1D wraps around its knots and draws one value per knot', () => {
  const calls = vi.fn<() => number>(mulberry32(5));
  const noise = noise1D(calls, 16);
  expect(calls).toHaveBeenCalledTimes(16);
  const samples = Array.from({ length: 80 }, (_, i) => noise(i * 0.37 - 5));
  expect(fingerprint(samples)).toBe('ad546750-7364a74c');
  expect(noise(3)).toBe(noise(19));
});

test('noise2D is a function of the seed and the position', () => {
  const noise = noise2D(9);
  const grid = Array.from({ length: 100 }, (_, i) =>
    noise((i % 10) * 0.7 - 2, Math.floor(i / 10) * 0.45),
  );
  expect(fingerprint(grid)).toBe('c411723f-886ac051');
  expect(noise2D(9)(1.5, 2.5)).toBe(noise(1.5, 2.5));
});

test('shuffled permutes every index with count minus one draws', () => {
  const random = vi.spyOn(Math, 'random').mockImplementation(mulberry32(11));
  const order = shuffled(40);
  expect(random).toHaveBeenCalledTimes(39);
  expect([...order].toSorted((a, b) => a - b)).toStrictEqual(
    Array.from({ length: 40 }, (_, i) => i),
  );
  expect(fingerprint(order)).toBe('d09b4505-5870998a');
});
