import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

function knotAt(knots: Vec2[], i: number) {
  return knots[Math.max(0, Math.min(knots.length - 1, i))];
}

function catmullRom([p0, p1, p2, p3]: [number, number, number, number], progress: number) {
  const squared = progress * progress;
  const cubed = squared * progress;
  return (
    0.5 *
    (2 * p1 +
      (p2 - p0) * progress +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * squared +
      (3 * p1 - p0 - 3 * p2 + p3) * cubed)
  );
}

function spanPoints(knots: Vec2[], i: number, perSpan: number): Vec2[] {
  const [before, start, end, after] = [
    knotAt(knots, i - 1),
    knotAt(knots, i),
    knotAt(knots, i + 1),
    knotAt(knots, i + 2),
  ];
  return Array.from({ length: perSpan }, (_, k) => {
    const progress = k / perSpan;
    return {
      x: catmullRom([before.x, start.x, end.x, after.x], progress),
      y: catmullRom([before.y, start.y, end.y, after.y], progress),
    };
  });
}

export function smoothStroke(knots: Vec2[], perSpan = 8): Vec2[] {
  if (knots.length < 3) return knots;
  const spans = Array.from({ length: knots.length - 1 }, (_, i) => spanPoints(knots, i, perSpan));
  return [...spans.flat(), knots[knots.length - 1]];
}
