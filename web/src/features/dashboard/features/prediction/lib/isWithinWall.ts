import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

export function isWithinWall(at: Vec2, width: number, height: number): boolean {
  return at.x >= 0 && at.x <= width && at.y >= 0 && at.y <= height;
}
