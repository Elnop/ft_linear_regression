import { noise1D } from '@/features/graffiti/features/animation-director/lib/noise1D.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';

export class PathNoise {
  private readonly pressure: ((x: number) => number)[];
  private readonly distance: ((x: number) => number)[];
  private readonly wobble: ((x: number) => number)[];
  private readonly pace: (x: number) => number;

  constructor(random: RandomGenerator) {
    this.pressure = [noise1D(random), noise1D(random)];
    this.distance = [noise1D(random), noise1D(random)];
    this.wobble = [noise1D(random), noise1D(random)];
    this.pace = noise1D(random);
  }

  flowAt(travelled: number): number {
    return 1 + 0.12 * this.pressure[0](travelled / 150) + 0.06 * this.pressure[1](travelled / 40);
  }

  sigmaScaleAt(travelled: number): number {
    return 1 + 0.12 * this.distance[0](travelled / 220) + 0.05 * this.distance[1](travelled / 60);
  }

  offsetAt(travelled: number): number {
    return 1.6 * this.wobble[0](travelled / 380) + 0.4 * this.wobble[1](travelled / 90);
  }

  paceAt(travelled: number): number {
    return 1 + 0.12 * this.pace(travelled / 110);
  }
}
