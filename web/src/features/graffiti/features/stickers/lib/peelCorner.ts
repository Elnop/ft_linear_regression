import type { Corner } from '@/features/graffiti/features/stickers/StickersTypes.ts';

type CornerCut = { index: number; bevel: number[][]; triangle: number[][]; matrix: string };

function topLeft(_width: number, _height: number, size: number): CornerCut {
  return {
    index: 0,
    bevel: [
      [0, size],
      [size, 0],
    ],
    triangle: [
      [0, 0],
      [size, 0],
      [0, size],
    ],
    matrix: `0 -1 -1 0 ${size} ${size}`,
  };
}

function topRight(width: number, _height: number, size: number): CornerCut {
  return {
    index: 1,
    bevel: [
      [width - size, 0],
      [width, size],
    ],
    triangle: [
      [width - size, 0],
      [width, 0],
      [width, size],
    ],
    matrix: `0 1 1 0 ${width - size} ${size - width}`,
  };
}

function bottomRight(width: number, height: number, size: number): CornerCut {
  return {
    index: 2,
    bevel: [
      [width, height - size],
      [width - size, height],
    ],
    triangle: [
      [width, height - size],
      [width, height],
      [width - size, height],
    ],
    matrix: `0 -1 -1 0 ${width + height - size} ${width + height - size}`,
  };
}

function bottomLeft(_width: number, height: number, size: number): CornerCut {
  return {
    index: 3,
    bevel: [
      [size, height],
      [0, height - size],
    ],
    triangle: [
      [size, height],
      [0, height],
      [0, height - size],
    ],
    matrix: `0 1 1 0 ${size - height} ${height - size}`,
  };
}

const CORNER_CUTS: Record<Corner, (width: number, height: number, size: number) => CornerCut> = {
  topLeft,
  topRight,
  bottomRight,
  bottomLeft,
};

export function peelCorner(corner: Corner, width: number, height: number, size: number) {
  return CORNER_CUTS[corner](width, height, size);
}
