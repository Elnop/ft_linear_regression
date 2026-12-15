import type {
  FilmSize,
  FootprintCenter,
} from '@/features/graffiti/features/canvas/types/FootprintTypes.ts';

export class SplatFootprint {
  readonly centerX: number;
  readonly centerY: number;
  readonly cellRadius: number;
  readonly x0: number;
  readonly x1: number;
  readonly y0: number;
  readonly y1: number;

  constructor(center: FootprintCenter, size: FilmSize) {
    this.centerX = center.x;
    this.centerY = center.y;
    this.cellRadius = center.radius;
    this.x0 = Math.max(0, Math.floor(center.x - center.radius));
    this.x1 = Math.min(size.filmWidth - 1, Math.ceil(center.x + center.radius));
    this.y0 = Math.max(0, Math.floor(center.y - center.radius));
    this.y1 = Math.min(size.filmHeight - 1, Math.ceil(center.y + center.radius));
  }

  get empty(): boolean {
    return this.x0 > this.x1 || this.y0 > this.y1;
  }

  distanceSquared(x: number, y: number): number {
    return (
      ((x - this.centerX) ** 2 + (y - this.centerY) ** 2) / (this.cellRadius * this.cellRadius)
    );
  }

  totalWeight(): number {
    let total = 0;
    for (let y = this.y0; y <= this.y1; y++) {
      for (let x = this.x0; x <= this.x1; x++) {
        const distanceSquared = this.distanceSquared(x, y);
        if (distanceSquared < 1) total += 1 - distanceSquared;
      }
    }
    return total;
  }
}
