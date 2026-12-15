import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

export class SampledPath {
  readonly length: number;
  private readonly points: Vec2[];
  private readonly cumulativeLengths: number[] = [0];

  constructor(points: Vec2[]) {
    this.points = points;
    for (let i = 1; i < points.length; i++) {
      this.cumulativeLengths.push(
        this.cumulativeLengths[i - 1] +
          Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y),
      );
    }
    this.length = this.cumulativeLengths[this.cumulativeLengths.length - 1];
  }

  at(distance: number): Vec2 {
    const i = this.segmentIndex(distance);
    const span = this.cumulativeLengths[i] - this.cumulativeLengths[i - 1] || 1;
    const progress = Math.min(1, Math.max(0, (distance - this.cumulativeLengths[i - 1]) / span));
    const start = this.points[i - 1];
    const end = this.points[i];
    return {
      x: start.x + (end.x - start.x) * progress,
      y: start.y + (end.y - start.y) * progress,
    };
  }

  normal(distance: number): Vec2 {
    const i = this.segmentIndex(distance);
    const dx = this.points[i].x - this.points[i - 1].x;
    const dy = this.points[i].y - this.points[i - 1].y;
    const segmentLength = Math.hypot(dx, dy) || 1;
    return { x: -dy / segmentLength, y: dx / segmentLength };
  }

  private segmentIndex(distance: number): number {
    let i = 1;
    while (i < this.cumulativeLengths.length - 1 && this.cumulativeLengths[i] < distance) i++;
    return i;
  }
}
