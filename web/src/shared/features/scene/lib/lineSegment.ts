import { estimatePrice } from '@core/estimatePrice.ts';
import { hasFiniteThetas } from '@core/hasFiniteThetas.ts';
import type { Thetas } from '@core/types/CoreTypes.ts';

import type { Rectangle, Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

function clipRange(edges: [number, number][]): [number, number] | null {
  let entry = 0;
  let exit = 1;
  for (const [direction, distance] of edges) {
    if (direction === 0) {
      if (distance < 0) return null;
      continue;
    }
    const ratio = distance / direction;
    if (direction < 0) entry = Math.max(entry, ratio);
    else exit = Math.min(exit, ratio);
    if (entry > exit) return null;
  }
  return [entry, exit];
}

function pointAt(start: Vec2, dx: number, dy: number, ratio: number): Vec2 {
  return { x: start.x + dx * ratio, y: start.y + dy * ratio };
}

function clipSegment(start: Vec2, end: Vec2, rectangle: Rectangle): [Vec2, Vec2] | null {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const range = clipRange([
    [-dx, start.x - rectangle.x],
    [dx, rectangle.x + rectangle.width - start.x],
    [-dy, start.y - rectangle.y],
    [dy, rectangle.y + rectangle.height - start.y],
  ]);
  if (!range) return null;
  return [pointAt(start, dx, dy, range[0]), pointAt(start, dx, dy, range[1])];
}

function lineEnds(thetas: Thetas, chart: ChartMapping): [Vec2, Vec2] | null {
  if (!hasFiniteThetas(thetas)) return null;
  const { kmMin, kmMax } = chart.domain;
  const start = chart.point(kmMin, estimatePrice(thetas, kmMin));
  const end = chart.point(kmMax, estimatePrice(thetas, kmMax));
  return [start.x, start.y, end.x, end.y].every(Number.isFinite) ? [start, end] : null;
}

export function lineSegment(
  thetas: Thetas,
  chart: ChartMapping,
  clip: Rectangle,
): [Vec2, Vec2] | null {
  const ends = lineEnds(thetas, chart);
  const segment = ends && clipSegment(ends[0], ends[1], clip);
  if (!segment || Math.hypot(segment[1].x - segment[0].x, segment[1].y - segment[0].y) < 4) {
    return null;
  }
  return segment;
}
