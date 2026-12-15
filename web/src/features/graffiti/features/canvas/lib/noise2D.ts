import { blend } from '@/features/graffiti/features/canvas/lib/blend.ts';
import { smoothstep } from '@/features/graffiti/shared/features/easing/smoothstep.ts';

export function noise2D(seed: number): (x: number, y: number) => number {
  function hash(i: number, j: number) {
    let mixed = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(seed, 982451653);
    mixed = Math.imul(mixed ^ (mixed >>> 13), 1274126177);
    return ((mixed ^ (mixed >>> 16)) >>> 0) / 4294967296;
  }
  return (x: number, y: number) => {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const blendX = smoothstep(x - i);
    return blend(
      blend(hash(i, j), hash(i + 1, j), blendX),
      blend(hash(i, j + 1), hash(i + 1, j + 1), blendX),
      smoothstep(y - j),
    );
  };
}
