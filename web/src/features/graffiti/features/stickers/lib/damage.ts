import { mulberry32 } from '@/features/graffiti/shared/features/random/lib/mulberry32.ts';
import { peelCorner } from '@/features/graffiti/features/stickers/lib/peelCorner.ts';
import { toPoints } from '@/features/graffiti/features/stickers/lib/toPoints.ts';
import type {
  Corner,
  PeelGeometry,
  TornEdgeOptions,
} from '@/features/graffiti/features/stickers/StickersTypes.ts';

const SEGMENT_COUNT = 14;

export function peelGeometry(
  width: number,
  height: number,
  [corner, fraction]: [Corner, number],
): PeelGeometry {
  const cut = peelCorner(corner, width, height, fraction * Math.min(width, height));
  const keep = [
    [0, 0],
    [width, 0],
    [width, height],
    [0, height],
  ].flatMap((point, i) => (i === cut.index ? cut.bevel : [point]));
  return { keep: toPoints(keep), cut: toPoints(cut.triangle), matrix: `matrix(${cut.matrix})` };
}

function edgeHeight(i: number, height: number, edgeY: number) {
  if (i === 0) return -1;
  if (i === SEGMENT_COUNT) return height + 1;
  return edgeY;
}

export function tornEdge({ width, height, x, seed, inset = 0 }: TornEdgeOptions) {
  const random = mulberry32(seed);
  const slant = (random() - 0.5) * 0.25 * width;
  const edge = Array.from({ length: SEGMENT_COUNT + 1 }, (_, i) => {
    const progress = i / SEGMENT_COUNT;
    return [
      x + slant * (progress - 0.5) + (random() - 0.5) * 0.06 * width + inset,
      progress * height,
    ];
  });
  return toPoints([
    [-1, -1],
    ...edge.map(([edgeX, edgeY], i) => [edgeX, edgeHeight(i, height, edgeY)]),
    [-1, height + 1],
  ]);
}
