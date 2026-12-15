import { imageField } from '@/features/graffiti/features/canvas/lib/imageField.ts';
import type {
  FieldSize,
  Roughness,
} from '@/features/graffiti/features/canvas/types/RoughnessTypes.ts';
import { mulberry32 } from '@/features/graffiti/shared/features/random/lib/mulberry32.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

function fallbackField(size: FieldSize, random: RandomGenerator): Float32Array {
  const field = new Float32Array(size.width * size.height);
  for (let i = 0; i < field.length; i++) field[i] = 0.3 + 0.4 * random();
  return field;
}

function fieldLookup(field: Float32Array, size: FieldSize): Roughness {
  return {
    at(x: number, y: number) {
      const i = Math.min(size.width - 1, Math.max(0, Math.floor(x)));
      const j = Math.min(size.height - 1, Math.max(0, Math.floor(y)));
      return field[j * size.width + i];
    },
  };
}

export function computeRoughness(
  image: HTMLImageElement,
  cssWidth: number,
  cssHeight: number,
  scale: number,
): Roughness {
  const size = {
    width: Math.max(1, Math.ceil(cssWidth * scale)),
    height: Math.max(1, Math.ceil(cssHeight * scale)),
  };
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const random = mulberry32(1337);
  return fieldLookup(
    context ? imageField(context, image, size, random) : fallbackField(size, random),
    size,
  );
}
