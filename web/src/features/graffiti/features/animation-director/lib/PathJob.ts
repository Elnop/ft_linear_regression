import { PathNoise } from '@/features/graffiti/features/animation-director/lib/PathNoise.ts';
import { pathStops } from '@/features/graffiti/features/animation-director/lib/pathStops.ts';
import { randomSeed } from '@/features/graffiti/features/animation-director/lib/randomSeed.ts';
import { SampledPath } from '@/features/graffiti/features/animation-director/lib/SampledPath.ts';
import { Sprayer } from '@/features/graffiti/features/animation-director/lib/Sprayer.ts';
import type {
  PathStop,
  SprayPathOptions,
} from '@/features/graffiti/features/animation-director/types/NozzleTypes.ts';
import {
  NOMINAL_SPEED,
  PATH_DEFAULTS,
} from '@/features/graffiti/features/animation-director/configs/NozzleConfig.ts';
import { smoothstep } from '@/features/graffiti/shared/features/easing/smoothstep.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Job } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';
import { mulberry32 } from '@/features/graffiti/shared/features/random/lib/mulberry32.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

const SPRAY_SIGMA = 3.6;

export class PathJob implements Job {
  readonly layer: Layer;
  readonly position: Vec2;
  private readonly sprayer: Sprayer;
  private readonly path: SampledPath;
  private readonly length: number;
  private readonly speed: number;
  private readonly taper: boolean;
  private readonly sigma0: number;
  private readonly rate: number;
  private readonly ramp: number;
  private readonly noise: PathNoise;
  private readonly stops: PathStop[];
  private travelled = 0;
  private wait: number;
  private tail: number;

  constructor(layer: Layer, points: Vec2[], options: SprayPathOptions) {
    const random = mulberry32(options.seed ?? randomSeed());
    const dwell = (options.dwell ?? PATH_DEFAULTS.dwell) / 1000;
    this.layer = layer;
    this.position = { ...points[0] };
    this.sprayer = new Sprayer(layer, random);
    this.path = new SampledPath(points);
    this.length = this.path.length;
    this.speed = options.speed ?? NOMINAL_SPEED;
    this.taper = options.end ? options.end === 'taper' : random() < 0.5;
    this.sigma0 = (options.width ?? PATH_DEFAULTS.width) / SPRAY_SIGMA;
    this.rate =
      (options.load ?? PATH_DEFAULTS.load) * NOMINAL_SPEED * Math.sqrt(2 * Math.PI) * this.sigma0;
    this.noise = new PathNoise(random);
    this.ramp = Math.min(90, this.length * 0.12);
    this.stops = pathStops(this.length, options.hesitations, random);
    this.wait = dwell;
    this.tail = this.taper ? 0 : dwell;
  }

  update(deltaSeconds: number): boolean {
    const remaining = this.travel(this.dwellAtStart(deltaSeconds));
    this.dwellAtEnd(remaining);
    return this.travelled >= this.length && this.tail <= 0;
  }

  private dwellAtStart(deltaSeconds: number): number {
    if (this.wait <= 0) return deltaSeconds;
    const chunk = Math.min(this.wait, deltaSeconds);
    this.emit(0, chunk);
    this.wait -= chunk;
    return deltaSeconds - chunk;
  }

  private travel(deltaSeconds: number): number {
    let remaining = deltaSeconds;
    while (remaining > 1e-6 && this.travelled < this.length) {
      const velocity = this.speedAt(this.travelled);
      const step = Math.min(remaining, 1 / velocity);
      this.emit(this.travelled, step);
      this.travelled = Math.min(this.length, this.travelled + velocity * step);
      remaining -= step;
    }
    return remaining;
  }

  private dwellAtEnd(remaining: number): void {
    if (this.travelled >= this.length && remaining > 0 && this.tail > 0) {
      const chunk = Math.min(this.tail, remaining);
      this.emit(this.length, chunk);
      this.tail -= chunk;
    }
  }

  private speedAt(travelled: number): number {
    const { speed, length, ramp } = this;
    let velocity =
      speed *
      (0.42 + 0.58 * smoothstep(travelled / ramp) * smoothstep((length - travelled) / ramp));
    if (this.taper) {
      velocity = Math.max(velocity, speed * 0.8 * smoothstep((travelled - (length - ramp)) / ramp));
    }
    for (const stop of this.stops) {
      velocity *= 1 - stop.depth * Math.exp(-(((travelled - stop.at) / stop.spread) ** 2));
    }
    return velocity * this.noise.paceAt(travelled);
  }

  private nozzleAt(travelled: number): Vec2 {
    const point = this.path.at(travelled);
    const normal = this.path.normal(travelled);
    const offset = this.noise.offsetAt(travelled);
    return { x: point.x + normal.x * offset, y: point.y + normal.y * offset };
  }

  private emit(travelled: number, deltaSeconds: number): void {
    const point = this.nozzleAt(travelled);
    this.position.x = point.x;
    this.position.y = point.y;
    let flow = this.noise.flowAt(travelled);
    const sigma = this.sigma0 * this.noise.sigmaScaleAt(travelled);
    if (this.taper) flow *= 0.15 + 0.85 * smoothstep((this.length - travelled) / 40);
    this.sprayer.spray(
      { x: point.x, y: point.y, sigma },
      this.rate * flow * deltaSeconds,
      deltaSeconds,
    );
  }
}
