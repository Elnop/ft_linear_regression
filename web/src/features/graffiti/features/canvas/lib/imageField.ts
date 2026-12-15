import { boxBlur } from '@/features/graffiti/features/canvas/lib/boxBlur.ts';
import { coverRectangle } from '@/features/graffiti/features/canvas/lib/coverRectangle.ts';
import type { FieldSize } from '@/features/graffiti/features/canvas/types/RoughnessTypes.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

const BLUR_RADIUS = 3;

function readLuminance(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  size: FieldSize,
): Float32Array {
  context.canvas.width = size.width;
  context.canvas.height = size.height;
  const cover = coverRectangle(image.naturalWidth, image.naturalHeight, size.width, size.height);
  context.drawImage(image, cover.x, cover.y, cover.width, cover.height);
  const pixels = context.getImageData(0, 0, size.width, size.height).data;
  const luminance = new Float32Array(size.width * size.height);
  for (let i = 0; i < luminance.length; i++) {
    luminance[i] =
      (0.3 * pixels[i * 4] + 0.59 * pixels[i * 4 + 1] + 0.11 * pixels[i * 4 + 2]) / 255;
  }
  return luminance;
}

function meanDeviation(luminance: Float32Array, blurred: Float32Array): number {
  let mean = 0;
  for (let i = 0; i < luminance.length; i++) mean += Math.abs(luminance[i] - blurred[i]);
  return mean / luminance.length || 0.01;
}

function deviationField(
  luminance: Float32Array,
  blurred: Float32Array,
  mean: number,
  random: RandomGenerator,
): Float32Array {
  const field = new Float32Array(luminance.length);
  for (let i = 0; i < luminance.length; i++) {
    const deviation = (luminance[i] - blurred[i]) / mean;
    const value = 0.3 * Math.abs(deviation) + (deviation < 0 ? 0.2 * -deviation : 0);
    field[i] = Math.min(1, Math.max(0, 0.22 + value + 0.25 * (random() - 0.5)));
  }
  return field;
}

export function imageField(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  size: FieldSize,
  random: RandomGenerator,
): Float32Array {
  const luminance = readLuminance(context, image, size);
  const blurred = boxBlur(luminance, { ...size, radius: BLUR_RADIUS });
  return deviationField(luminance, blurred, meanDeviation(luminance, blurred), random);
}
