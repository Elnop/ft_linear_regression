import type {
  FootprintCenter,
  MistSize,
} from '@/features/graffiti/features/canvas/types/FootprintTypes.ts';

export class MistFootprint {
  readonly centerX: number;
  readonly centerY: number;
  readonly reach: number;
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;

  constructor(center: FootprintCenter, size: MistSize) {
    this.centerX = center.x;
    this.centerY = center.y;
    this.reach = Math.max(center.radius, 0.5);
    this.x0 = Math.max(0, Math.floor(center.x - this.reach - 0.5));
    this.y0 = Math.max(0, Math.floor(center.y - this.reach - 0.5));
    this.x1 = Math.min(size.mistWidth - 1, Math.floor(center.x + this.reach + 0.5));
    this.y1 = Math.min(size.mistHeight - 1, Math.floor(center.y + this.reach + 0.5));
  }

  get empty(): boolean {
    return this.x0 > this.x1 || this.y0 > this.y1;
  }

  coverage(x: number, y: number): number {
    const dx = x + 0.5 - this.centerX;
    const dy = y + 0.5 - this.centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return Math.min(1, Math.max(0, this.reach + 0.5 - distance));
  }
}
