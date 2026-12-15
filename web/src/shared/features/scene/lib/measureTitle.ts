import type { Rectangle, Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import { titleLetters } from '@/shared/features/scene/lib/titleLetters.ts';
import { LINE_HEIGHT, STROKE } from '@/shared/features/scene/configs/TitleConfig.ts';

function boundsOf(points: Vec2[]): Rectangle {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  const margin = STROKE / 2 + 0.08;
  const x = Math.min(...xs) - margin;
  const y = Math.min(...ys) - margin;
  return { x, y, width: Math.max(...xs) + margin - x, height: Math.max(...ys) + margin - y };
}

export function measureTitle(texts: string[]): Rectangle {
  const lines = texts.map((text, k) => ({ text, x: 0, baseline: k * LINE_HEIGHT }));
  const strokes = titleLetters({ em: 1, lines }, () => 0.5).flat(2);
  return boundsOf(strokes.flatMap((stroke) => stroke.points));
}
