import type {
  DirtyArea,
  Layer,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

const COLOR: Layer['color'] = [1, 0.17, 0.84];

function emptyDirtyArea(): DirtyArea {
  return { x0: 0, y0: 0, x1: -1, y1: -1, empty: true, grow: () => {}, reset: () => {} };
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

function inertOperations() {
  return {
    depositFilm: () => {},
    depositSplat: () => {},
    depositMist: () => {},
    follow: () => {},
    shownColor: () => COLOR,
    dry: () => {},
  };
}

export function fakeLayer(): Layer {
  const bounds = { x: 0, y: 0, width: 8, height: 8 };
  return {
    id: 1,
    bounds,
    hex: '#ff2bd6',
    color: COLOR,
    z: 0,
    anchor: undefined,
    shown: bounds,
    opacity: 1,
    gray: 0,
    gloss: 1,
    active: emptyDirtyArea(),
    filmDirty: emptyDirtyArea(),
    mistDirty: emptyDirtyArea(),
    wet: false,
    ...emptyBuffers(),
    ...inertOperations(),
  };
}
