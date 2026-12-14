import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import type { Glyph } from '@/shared/features/scene/types/TitleTypes.ts';

function points(...xy: number[]): Vec2[] {
  const out: Vec2[] = [];
  for (let i = 0; i < xy.length; i += 2) out.push({ x: xy[i], y: xy[i + 1] });
  return out;
}

const BOWL = points(
  0.7,
  -0.78,
  0.46,
  -1,
  0.14,
  -0.86,
  0,
  -0.46,
  0.12,
  -0.06,
  0.42,
  0.02,
  0.68,
  -0.3,
);

export const GLYPHS: Record<string, Glyph> = {
  f: {
    advance: 0.62,
    strokes: [
      points(0.68, -1.42, 0.5, -1.62, 0.28, -1.5, 0.2, -1.05, 0.19, -0.45, 0.17, 0.05),
      points(-0.02, -0.92, 0.3, -0.98, 0.58, -1.02),
    ],
  },
  t: {
    advance: 0.66,
    strokes: [
      points(0.22, -1.48, 0.2, -0.7, 0.22, -0.16, 0.38, 0.02, 0.6, -0.08),
      points(-0.02, -0.92, 0.3, -0.98, 0.62, -1.04),
    ],
  },
  _: {
    advance: 0.92,
    strokes: [points(-0.02, 0.26, 0.4, 0.24, 0.86, 0.2)],
  },
  l: {
    advance: 0.42,
    strokes: [points(0.12, -1.68, 0.08, -1, 0.06, -0.3, 0.14, 0, 0.32, -0.06)],
  },
  i: {
    advance: 0.36,
    strokes: [points(0.1, -0.98, 0.07, -0.5, 0.08, 0.02)],
    dot: { x: 0.14, y: -1.42 },
  },
  n: {
    advance: 0.9,
    strokes: [
      points(0.04, -1.02, 0.03, -0.5, 0.04, 0.03),
      points(0.06, -0.62, 0.24, -0.94, 0.5, -1, 0.68, -0.8, 0.7, -0.4, 0.72, 0.03),
    ],
  },
  e: {
    advance: 0.86,
    strokes: [
      points(
        0.04,
        -0.5,
        0.4,
        -0.52,
        0.72,
        -0.58,
        0.64,
        -0.88,
        0.4,
        -1,
        0.12,
        -0.86,
        0,
        -0.46,
        0.12,
        -0.08,
        0.42,
        0.02,
        0.72,
        -0.14,
      ),
    ],
  },
  a: {
    advance: 0.96,
    strokes: [BOWL, points(0.74, -1.04, 0.72, -0.5, 0.74, -0.1, 0.9, 0.02)],
  },
  r: {
    advance: 0.72,
    strokes: [
      points(0.04, -1.02, 0.03, -0.5, 0.04, 0.03),
      points(0.06, -0.58, 0.22, -0.9, 0.44, -1.02, 0.66, -0.92),
    ],
  },
  g: {
    advance: 0.94,
    strokes: [BOWL, points(0.74, -1.04, 0.74, -0.4, 0.7, 0.3, 0.46, 0.58, 0.16, 0.54, 0.02, 0.36)],
  },
  s: {
    advance: 0.8,
    strokes: [
      points(
        0.66,
        -0.88,
        0.42,
        -1.01,
        0.14,
        -0.92,
        0.1,
        -0.66,
        0.36,
        -0.5,
        0.62,
        -0.34,
        0.66,
        -0.1,
        0.42,
        0.03,
        0.12,
        -0.01,
        -0.02,
        -0.16,
      ),
    ],
  },
  o: {
    advance: 0.86,
    strokes: [
      points(
        0.5,
        -1,
        0.16,
        -0.88,
        0,
        -0.46,
        0.14,
        -0.06,
        0.44,
        0.03,
        0.72,
        -0.28,
        0.74,
        -0.7,
        0.54,
        -0.98,
        0.3,
        -0.96,
      ),
    ],
  },
};
