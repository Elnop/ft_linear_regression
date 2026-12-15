import type { SpraySpot } from '@/features/graffiti/features/animation-director/types/NozzleTypes.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import { gaussian } from '@/features/graffiti/shared/features/random/lib/gaussian.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

const DROPLET = 0.05;
const MIST_CLUMPS = 0.12;
const SPLATS_PER_SECOND = 2.2;
const MIST_PER_MASS = 255 / 1.6;

export class Sprayer {
  private readonly layer: Layer;
  private readonly random: RandomGenerator;

  constructor(layer: Layer, random: RandomGenerator) {
    this.layer = layer;
    this.random = random;
  }

  spray(spot: SpraySpot, mass: number, deltaSeconds: number): void {
    const dropletCount = Math.floor(mass / DROPLET + this.random());
    this.scatterDroplets(spot, dropletCount);
    this.scatterClumps(spot, Math.floor(dropletCount * MIST_CLUMPS + this.random()));
    this.splat(spot, deltaSeconds);
  }

  private scatterDroplets(spot: SpraySpot, count: number): void {
    for (let k = 0; k < count; k++) {
      const dx = gaussian(this.random) * spot.sigma;
      const dy = gaussian(this.random) * spot.sigma;
      const dropletMass = DROPLET * Math.exp(0.6 * gaussian(this.random) - 0.18);
      const offCenter = Math.sqrt(dx * dx + dy * dy) / spot.sigma;
      if (offCenter > 1.1 && this.random() < (offCenter - 1.1) * 1.4) {
        this.layer.depositMist(
          spot.x + dx,
          spot.y + dy,
          dropletMass * MIST_PER_MASS,
          0.4 + 0.3 * this.random(),
        );
      } else this.layer.depositFilm(spot.x + dx, spot.y + dy, dropletMass);
    }
  }

  private scatterClumps(spot: SpraySpot, count: number): void {
    const { random } = this;
    for (let k = 0; k < count; k++) {
      const spread = spot.sigma * (random() < 0.06 ? 3.4 : 1.8);
      this.cluster(spot.x + gaussian(random) * spread, spot.y + gaussian(random) * spread);
    }
  }

  private cluster(clumpX: number, clumpY: number): void {
    const { random } = this;
    const size = 1 + Math.floor(random() * random() * 6);
    for (let j = 0; j < size; j++) {
      this.droplet(clumpX + gaussian(random) * 1.6, clumpY + gaussian(random) * 1.6);
    }
  }

  private droplet(x: number, y: number): void {
    const { random } = this;
    const big = random() < 0.07;
    const radius = big ? 0.8 + random() * 0.8 : 0.3 + random() * 0.45;
    this.layer.depositMist(x, y, big ? 140 + random() * 115 : 40 + random() * 80, radius);
  }

  private splat(spot: SpraySpot, deltaSeconds: number): void {
    const { random } = this;
    if (random() < SPLATS_PER_SECOND * deltaSeconds) {
      const splatRadius = spot.sigma * (0.25 + 0.3 * random());
      this.layer.depositSplat(
        spot.x + gaussian(random) * spot.sigma * 1.3,
        spot.y + gaussian(random) * spot.sigma * 1.3,
        splatRadius,
        DROPLET * (8 + 30 * random() ** 2),
      );
    }
  }
}
