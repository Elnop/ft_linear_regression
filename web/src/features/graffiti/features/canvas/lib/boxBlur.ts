import type { BlurShape } from '@/features/graffiti/features/canvas/types/RoughnessTypes.ts';

function rowAverage(source: Float32Array, shape: BlurShape, x: number, y: number): number {
  let sum = 0;
  let count = 0;
  const last = Math.min(shape.width - 1, x + shape.radius);
  for (let i = Math.max(0, x - shape.radius); i <= last; i++, count++) {
    sum += source[y * shape.width + i];
  }
  return sum / count;
}

function columnAverage(source: Float32Array, shape: BlurShape, x: number, y: number): number {
  let sum = 0;
  let count = 0;
  const last = Math.min(shape.height - 1, y + shape.radius);
  for (let j = Math.max(0, y - shape.radius); j <= last; j++, count++) {
    sum += source[j * shape.width + x];
  }
  return sum / count;
}

function blurRows(source: Float32Array, shape: BlurShape): Float32Array {
  const blurred = new Float32Array(source.length);
  for (let y = 0; y < shape.height; y++) {
    for (let x = 0; x < shape.width; x++) {
      blurred[y * shape.width + x] = rowAverage(source, shape, x, y);
    }
  }
  return blurred;
}

function blurColumns(source: Float32Array, shape: BlurShape): Float32Array {
  const blurred = new Float32Array(source.length);
  for (let y = 0; y < shape.height; y++) {
    for (let x = 0; x < shape.width; x++) {
      blurred[y * shape.width + x] = columnAverage(source, shape, x, y);
    }
  }
  return blurred;
}

export function boxBlur(source: Float32Array, shape: BlurShape): Float32Array {
  return blurColumns(blurRows(source, shape), shape);
}
