import { noise1D } from '@/features/graffiti/features/animation-director/lib/noise1D.ts';
import { randomSeed } from '@/features/graffiti/features/animation-director/lib/randomSeed.ts';
import { Sprayer } from '@/features/graffiti/features/animation-director/lib/Sprayer.ts';
import type { SprayDotOptions } from '@/features/graffiti/features/animation-director/types/NozzleTypes.ts';
import { DOT_DEFAULTS } from '@/features/graffiti/features/animation-director/configs/NozzleConfig.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Job } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';
import { gaussian } from '@/features/graffiti/shared/features/random/lib/gaussian.ts';
import { mulberry32 } from '@/features/graffiti/shared/features/random/lib/mulberry32.ts';
import type { RandomGenerator } from '@/features/graffiti/shared/features/random/RandomTypes.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

export class DotJob implements Job {
  readonly layer: Layer;
  readonly position: Vec2;
  private readonly center: Vec2;
  private readonly random: RandomGenerator;
  private readonly sprayer: Sprayer;
  private readonly duration: number;
  private readonly sigma: number;
  private readonly rate: number;
  private readonly jitterX: (x: number) => number;
  private readonly jitterY: (x: number) => number;
  private readonly puffNoise: (x: number) => number;
  private elapsed = 0;

  constructor(layer: Layer, center: Vec2, options: SprayDotOptions) {
    const random = mulberry32(options.seed ?? randomSeed());
    const load = options.load ?? DOT_DEFAULTS.load;
    this.layer = layer;
    this.position = { ...center };
    this.center = center;
    this.random = random;
    this.sprayer = new Sprayer(layer, random);
    this.duration = (options.duration ?? DOT_DEFAULTS.duration) / 1000;
    this.sigma = (options.width ?? DOT_DEFAULTS.width) / DOT_DEFAULTS.sigmaDivisor;
    this.rate = (load * 2 * Math.PI * this.sigma * this.sigma) / this.duration;
    this.jitterX = noise1D(random);
    this.jitterY = noise1D(random);
    this.puffNoise = noise1D(random);
  }

  update(deltaSeconds: number): boolean {
    const step = Math.min(deltaSeconds, this.duration - this.elapsed);
    for (let k = 0; k < 6; k++) this.puff(step, k);
    this.elapsed += step;
    return this.elapsed >= this.duration;
  }

  private puff(step: number, k: number): void {
    const phase = (this.elapsed + (step * k) / 6) * 25;
    const offsetX = 1.3 * this.jitterX(phase) + gaussian(this.random) * 0.12 * this.sigma;
    const offsetY = 1.3 * this.jitterY(phase) + gaussian(this.random) * 0.12 * this.sigma;
    const boost = 1 + 0.5 * this.puffNoise(phase * 2);
    this.sprayer.spray(
      {
        x: this.center.x + offsetX,
        y: this.center.y + offsetY,
        sigma: this.sigma * (0.85 + 0.3 * this.random()),
      },
      (this.rate * step * boost) / 6,
      step / 6,
    );
  }
}
