import type { FilmGrid } from '@/features/graffiti/features/canvas/types/FootprintTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

export class FilmStorage {
  readonly bounds: Rectangle;
  readonly filmWidth: number;
  readonly filmHeight: number;
  readonly film: Float32Array;
  readonly wetMass: Float32Array;
  readonly pooled: Float32Array;
  readonly residual: Float32Array;
  readonly pin: Float32Array;
  readonly roughness: Float32Array;
  readonly reached: Uint8Array;
  readonly filmDelta: Float32Array;
  readonly wetDelta: Float32Array;
  readonly pooledDelta: Float32Array;
  readonly mistWidth: number;
  readonly mistHeight: number;
  readonly mist: Uint8Array;

  constructor(grid: FilmGrid) {
    this.bounds = grid.bounds;
    this.filmWidth = grid.filmWidth;
    this.filmHeight = grid.filmHeight;
    const cellCount = grid.filmWidth * grid.filmHeight;
    this.film = new Float32Array(cellCount);
    this.wetMass = new Float32Array(cellCount);
    this.pooled = new Float32Array(cellCount);
    this.residual = new Float32Array(cellCount);
    this.pin = new Float32Array(cellCount);
    this.roughness = new Float32Array(cellCount);
    this.reached = new Uint8Array(cellCount);
    this.filmDelta = new Float32Array(cellCount);
    this.wetDelta = new Float32Array(cellCount);
    this.pooledDelta = new Float32Array(cellCount);
    this.mistWidth = grid.bounds.width;
    this.mistHeight = grid.bounds.height;
    this.mist = new Uint8Array(this.mistWidth * this.mistHeight);
  }
}
