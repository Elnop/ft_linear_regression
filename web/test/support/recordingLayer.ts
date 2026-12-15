import type {
  DirtyArea,
  Layer,
  LayerOptions,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

const DEPOSIT_KINDS = { film: 1, splat: 2, mist: 3 } as const;

class DepositTally {
  film = 0;
  splat = 0;
  mist = 0;
  checksum = 0;

  add(kind: keyof typeof DEPOSIT_KINDS, values: number[]): void {
    this[kind]++;
    let mixed = this.checksum * 1.0000003 + DEPOSIT_KINDS[kind];
    for (const [index, value] of values.entries()) mixed += value * (index * 6 + 1);
    this.checksum = mixed % 1e9;
  }

  summary() {
    return { film: this.film, splat: this.splat, mist: this.mist, checksum: this.checksum };
  }
}

class StaticDirtyArea implements DirtyArea {
  x0 = Infinity;
  y0 = Infinity;
  x1 = -Infinity;
  y1 = -Infinity;
  empty = true;

  grow(): void {}

  reset(): void {}
}

function emptyBuffers() {
  return {
    filmWidth: 0,
    filmHeight: 0,
    film: new Float32Array(0),
    wetMass: new Float32Array(0),
    pooled: new Float32Array(0),
    residual: new Float32Array(0),
    pin: new Float32Array(0),
    roughness: new Float32Array(0),
    reached: new Uint8Array(0),
    filmDelta: new Float32Array(0),
    wetDelta: new Float32Array(0),
    pooledDelta: new Float32Array(0),
    mistWidth: 0,
    mistHeight: 0,
    mist: new Uint8Array(0),
  };
}

function inertFields() {
  return {
    ...emptyBuffers(),
    gray: 0,
    gloss: 1,
    active: new StaticDirtyArea(),
    filmDirty: new StaticDirtyArea(),
    mistDirty: new StaticDirtyArea(),
    wet: false,
    follow: () => {},
    shownColor: (): [number, number, number] => [1, 0.17, 0.84],
    dry: () => {},
  };
}

function identityOf(options: Partial<LayerOptions>) {
  const bounds = options.bounds ?? { x: 0, y: 0, width: 8, height: 8 };
  return {
    bounds,
    hex: options.color ?? '#ff2bd6',
    color: [1, 0.17, 0.84] as [number, number, number],
    z: options.z ?? 0,
    anchor: options.anchor,
    shown: bounds,
    opacity: options.opacity ?? 1,
  };
}

let nextId = 1;

export function recordingLayer(options: Partial<LayerOptions> = {}) {
  const tally = new DepositTally();
  const layer: Layer = {
    id: nextId++,
    ...identityOf(options),
    ...inertFields(),
    depositFilm: (x, y, mass) => tally.add('film', [x, y, mass]),
    depositSplat: (x, y, radius, mass) => tally.add('splat', [x, y, radius, mass]),
    depositMist: (x, y, amount, radius) => tally.add('mist', [x, y, amount, radius]),
  };
  return { layer, tally };
}
