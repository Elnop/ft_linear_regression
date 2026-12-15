import {
  GRAVITY,
  MIN_MOBILITY,
  SPREAD,
  THICKENING,
  TRAIL_GAIN,
  TRAIL_MIN,
} from '@/features/graffiti/shared/features/paint-engine/FlowConfig.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

export class FlowStep {
  private readonly layer: Layer;
  private readonly deltaSeconds: number;
  private mobility = 0;
  private poolShare = 0;
  private weightLeft = 0;
  private weightBelow = 0;
  private weightRight = 0;

  constructor(layer: Layer, deltaSeconds: number) {
    this.layer = layer;
    this.deltaSeconds = deltaSeconds;
  }

  flowCell(i: number, x: number) {
    const excess = this.prepare(i);
    if (excess <= 0) return;
    if (x < this.layer.filmWidth - 1) this.level(i, i + 1, excess);
    if (x > 0) this.level(i, i - 1, excess);
    this.flowDown(i, x, excess);
  }

  private prepare(i: number) {
    const { film, residual, wetMass } = this.layer;
    const thickness = film[i];
    if (thickness <= residual[i]) return 0;
    const mobility = wetMass[i] / thickness;
    if (mobility < MIN_MOBILITY) return 0;
    this.mobility = mobility;
    this.poolShare = this.layer.pooled[i] / thickness;
    return thickness - residual[i] * (1 + THICKENING * (1 - mobility));
  }

  private flowDown(i: number, x: number, excess: number) {
    const below = i + this.layer.filmWidth;
    const sum = this.weigh(below, x, excess);
    if (sum === 0) return;
    const amount = excess * Math.min(0.45, GRAVITY * this.mobility * excess * this.deltaSeconds);
    if (this.weightBelow > 0) this.pour(i, below, excess, (amount * this.weightBelow) / sum);
    if (this.weightLeft > 0) this.pour(i, below - 1, excess, (amount * this.weightLeft) / sum);
    if (this.weightRight > 0) this.pour(i, below + 1, excess, (amount * this.weightRight) / sum);
  }

  private weigh(below: number, x: number, excess: number) {
    this.weightBelow = this.accept(below, excess);
    this.weightLeft = x > 0 ? this.side(below - 1, excess) : 0;
    this.weightRight = x < this.layer.filmWidth - 1 ? this.side(below + 1, excess) : 0;
    return this.weightLeft + this.weightBelow + this.weightRight;
  }

  private pour(from: number, to: number, excess: number, amount: number) {
    this.reach(to, excess);
    this.move(from, to, amount);
  }

  private move(from: number, to: number, amount: number) {
    const { filmDelta, wetDelta, pooledDelta } = this.layer;
    filmDelta[from] -= amount;
    wetDelta[from] -= amount * this.mobility;
    pooledDelta[from] -= amount * this.poolShare;
    filmDelta[to] += amount;
    wetDelta[to] += amount * this.mobility;
    pooledDelta[to] += amount;
  }

  private reach(index: number, excess: number) {
    const { film, residual, reached, roughness } = this.layer;
    if (reached[index] || film[index] > residual[index] * 0.5) return;
    reached[index] = 1;
    residual[index] *=
      Math.min(0.85, Math.max(0.07, TRAIL_MIN + TRAIL_GAIN * excess)) *
      (0.75 + 0.5 * roughness[index]);
  }

  private level(from: number, to: number, excess: number) {
    const { film, residual, pin } = this.layer;
    const targetExcess = film[to] - residual[to];
    let amount = 0;
    if (film[to] > residual[to] * 0.5) {
      if (excess > targetExcess) {
        amount =
          SPREAD * this.mobility * (excess - Math.max(targetExcess, 0)) * this.deltaSeconds * 0.5;
      }
    } else if (excess > pin[to] * 2) {
      amount = SPREAD * this.mobility * (excess - pin[to] * 2) * this.deltaSeconds * 0.25;
    }
    if (amount > 0) this.move(from, to, Math.min(amount, excess * 0.2));
  }

  private accept(index: number, excess: number) {
    const { film, residual, pin } = this.layer;
    const thickness = film[index];
    const grip = 1.15 - 0.6 * this.layer.roughness[index];
    if (thickness > residual[index] * 0.5) return (0.3 + thickness) * grip;
    if (excess > pin[index]) return 0.3 * grip * Math.min(1, (excess - pin[index]) * 4);
    return this.fringe(excess, pin[index], grip);
  }

  private fringe(excess: number, pin: number, grip: number) {
    const closeness = (excess - 0.6 * pin) / (0.4 * pin);
    return closeness > 0 ? 0.015 * grip * closeness * closeness : 0;
  }

  private side(index: number, excess: number) {
    const { film, residual } = this.layer;
    return film[index] > residual[index] * 0.5 ? 0.12 * this.accept(index, excess) : 0;
  }
}
