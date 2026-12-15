import { FILM_SCALE } from '@/features/graffiti/features/canvas/configs/LayerConfig.ts';
import type { FilmStorage } from '@/features/graffiti/features/canvas/lib/FilmStorage.ts';
import { noise2D } from '@/features/graffiti/features/canvas/lib/noise2D.ts';
import type { Roughness } from '@/features/graffiti/features/canvas/types/RoughnessTypes.ts';
import { mulberry32 } from '@/features/graffiti/shared/features/random/lib/mulberry32.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

const CELL = 1 / FILM_SCALE;
const RESIDUAL = 0.85;
const PIN = 0.55;

export class FilmSeeder {
  private readonly storage: FilmStorage;
  private readonly roughness: Roughness;
  private readonly random: RandomGenerator;
  private readonly patch: (x: number, y: number) => number;
  private readonly originX: number;
  private readonly originY: number;

  constructor(storage: FilmStorage, roughness: Roughness, id: number) {
    this.storage = storage;
    this.roughness = roughness;
    this.random = mulberry32(id * 7919);
    this.patch = noise2D(id);
    this.originX = storage.bounds.x / CELL;
    this.originY = storage.bounds.y / CELL;
  }

  seed(): void {
    for (let j = 0; j < this.storage.filmHeight; j++) {
      for (let i = 0; i < this.storage.filmWidth; i++) this.seedCell(i, j);
    }
  }

  private seedCell(i: number, j: number): void {
    const cellRoughness = this.roughness.at(this.originX + i, this.originY + j);
    const patchNoise = this.patch((this.originX + i) / 3, (this.originY + j) / 3);
    const k = j * this.storage.filmWidth + i;
    this.storage.roughness[k] = cellRoughness;
    this.storage.residual[k] =
      RESIDUAL * (0.7 + 0.5 * cellRoughness + 0.3 * patchNoise + 0.1 * (this.random() - 0.5));
    this.storage.pin[k] =
      PIN *
      (0.3 +
        1.1 * cellRoughness * cellRoughness +
        1.4 * patchNoise * patchNoise * patchNoise +
        0.4 * this.random() * this.random());
  }
}
