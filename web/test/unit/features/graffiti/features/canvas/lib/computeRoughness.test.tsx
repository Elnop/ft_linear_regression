import { expect, test, vi } from 'vitest';
import { computeRoughness } from '@/features/graffiti/features/canvas/lib/computeRoughness.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

async function stripedImage() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 48;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('no 2d context');
  for (let i = 0; i < 64; i += 4) {
    context.fillStyle = `rgb(${(i * 37) % 256}, ${(i * 91) % 256}, ${(i * 13) % 256})`;
    context.fillRect(i, 0, 4, 48);
  }
  const image = new Image();
  image.src = canvas.toDataURL();
  await image.decode();
  return image;
}

function sampled(roughness: { at: (x: number, y: number) => number }) {
  return Array.from({ length: 120 }, (_, i) =>
    roughness.at((i % 12) * 3.7 - 4, Math.floor(i / 12) * 4.1 - 3),
  );
}

test('the roughness of an image keeps the same values', async () => {
  const roughness = computeRoughness(await stripedImage(), 40, 30, 1.5);
  expect(fingerprint(sampled(roughness))).toBe('4425f316-28d69815');
});

test('the roughness falls back to seeded noise without a 2d context', async () => {
  const image = await stripedImage();
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  const roughness = computeRoughness(image, 40, 30, 1.5);
  expect(fingerprint(sampled(roughness))).toBe('f867e3c3-d3c7b96f');
});

test('the lookup clamps outside the field', async () => {
  const roughness = computeRoughness(await stripedImage(), 10, 8, 1);
  expect(roughness.at(-5, -5)).toBe(roughness.at(0, 0));
  expect(roughness.at(500, 500)).toBe(roughness.at(9, 7));
});
