import { describe, expect, it } from 'vitest';
import { stepFlow } from '@/features/graffiti/shared/features/paint-engine/lib/stepFlow.ts';
import type {
  CellRectangle,
  DirtyArea,
  Layer,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

const WIDTH = 16;
const HEIGHT = 60;
const RESIDUAL = 0.85;
const PIN = 0.4;
const STEP = 1 / 120;

type Drop = { area: CellRectangle; thickness: number };

const BLOB: Drop = { area: { x0: 5, y0: 8, x1: 10, y1: 13 }, thickness: 6 };

function stateDirtyArea(): DirtyArea {
  return {
    x0: Infinity,
    y0: Infinity,
    x1: -Infinity,
    y1: -Infinity,
    get empty() {
      return this.x1 < this.x0;
    },
    grow(x0, y0, x1, y1) {
      this.x0 = Math.min(this.x0, x0);
      this.y0 = Math.min(this.y0, y0);
      this.x1 = Math.max(this.x1, x1);
      this.y1 = Math.max(this.y1, y1);
    },
    reset() {
      this.x0 = Infinity;
      this.y0 = Infinity;
      this.x1 = -Infinity;
      this.y1 = -Infinity;
    },
  };
}

function makeLayer(drop?: Drop): Layer {
  const cells = WIDTH * HEIGHT;
  const bounds = { x: 0, y: 0, width: WIDTH, height: HEIGHT };
  const layer: Layer = {
    id: 1,
    bounds,
    hex: '#ff2bd6',
    color: [1, 0.17, 0.84],
    z: 0,
    anchor: undefined,
    shown: bounds,
    opacity: 1,
    gray: 0,
    gloss: 1,
    filmWidth: WIDTH,
    filmHeight: HEIGHT,
    film: new Float32Array(cells),
    wetMass: new Float32Array(cells),
    pooled: new Float32Array(cells),
    residual: new Float32Array(cells).fill(RESIDUAL),
    pin: new Float32Array(cells).fill(PIN),
    roughness: new Float32Array(cells).fill(0.5),
    reached: new Uint8Array(cells),
    filmDelta: new Float32Array(cells),
    wetDelta: new Float32Array(cells),
    pooledDelta: new Float32Array(cells),
    mistWidth: WIDTH,
    mistHeight: HEIGHT,
    mist: new Uint8Array(cells),
    active: stateDirtyArea(),
    filmDirty: stateDirtyArea(),
    mistDirty: stateDirtyArea(),
    get wet() {
      return !this.active.empty;
    },
    depositFilm() {},
    depositSplat() {},
    depositMist() {},
    follow() {},
    shownColor: () => [1, 0.17, 0.84],
    dry() {
      this.wetMass.fill(0);
      this.active.reset();
    },
  };
  if (drop) {
    const { area, thickness } = drop;
    for (let y = area.y0; y <= area.y1; y++) {
      for (let x = area.x0; x <= area.x1; x++) {
        layer.film[y * WIDTH + x] = thickness;
        layer.wetMass[y * WIDTH + x] = thickness;
      }
    }
    layer.active.grow(area.x0, area.y0, area.x1, area.y1);
  }
  return layer;
}

function totals(layer: Layer) {
  let mass = 0;
  let weightedY = 0;
  for (let i = 0; i < layer.film.length; i++) {
    mass += layer.film[i];
    weightedY += layer.film[i] * Math.floor(i / layer.filmWidth);
  }
  return { mass, centerY: weightedY / mass };
}

function run(layer: Layer, steps: number) {
  for (let step = 0; step < steps; step++) stepFlow(layer, STEP);
}

describe('stepFlow', () => {
  it('drips a heavy blob down without creating or losing paint', () => {
    const layer = makeLayer(BLOB);
    const before = totals(layer);
    run(layer, 240);
    const after = totals(layer);
    expect(
      Math.abs(after.mass - before.mass) / before.mass < 1e-4,
      `${before.mass} → ${after.mass}`,
    ).toBe(true);
    expect(after.centerY > before.centerY, `${before.centerY} → ${after.centerY}`).toBe(true);
  });

  it('no longer flows once the layer is dried', () => {
    const layer = makeLayer(BLOB);
    layer.dry();
    const film = Float32Array.from(layer.film);
    run(layer, 10);
    expect(layer.wet).toBe(false);
    expect(layer.film).toStrictEqual(film);
    expect(film.some((thickness) => thickness > 0)).toBe(true);
  });

  it('does nothing while no cell is active', () => {
    const layer = makeLayer();
    layer.film.fill(3);
    layer.wetMass.fill(3);
    stepFlow(layer, STEP);
    expect(layer.film.every((thickness) => thickness === 3)).toBe(true);
    expect(layer.filmDirty.empty).toBe(true);
  });

  it('keeps a film at its residual thickness in place and settles it', () => {
    const layer = makeLayer({ area: BLOB.area, thickness: RESIDUAL });
    const film = Float32Array.from(layer.film);
    run(layer, 20);
    expect(layer.film).toStrictEqual(film);
    expect(layer.wet).toBe(false);
  });

  it('keeps every cell non-negative and the pooled paint within the film', () => {
    const layer = makeLayer(BLOB);
    run(layer, 240);
    for (let i = 0; i < layer.film.length; i++) {
      expect(layer.film[i]).toBeGreaterThanOrEqual(0);
      expect(layer.pooled[i]).toBeLessThanOrEqual(layer.film[i]);
    }
  });

  it('marks the cells the paint reached and flags them for redraw', () => {
    const layer = makeLayer(BLOB);
    run(layer, 120);
    expect(layer.reached.some((cell) => cell === 1)).toBe(true);
    expect(layer.reached[3 * WIDTH + 7]).toBe(0);
    expect(layer.filmDirty.empty).toBe(false);
    expect(layer.filmDirty.y1).toBeGreaterThan(13);
  });

  it('dries the wet mass over time while the paint is kept', () => {
    const layer = makeLayer(BLOB);
    const wetBefore = layer.wetMass.reduce((sum, mass) => sum + mass, 0);
    run(layer, 360);
    const wetAfter = layer.wetMass.reduce((sum, mass) => sum + mass, 0);
    expect(wetAfter).toBeLessThan(wetBefore * 0.5);
  });

  it('never leaks paint past the last row of the film', () => {
    const layer = makeLayer({
      area: { x0: 5, y0: HEIGHT - 6, x1: 10, y1: HEIGHT - 1 },
      thickness: 6,
    });
    const before = totals(layer);
    run(layer, 240);
    expect(Math.abs(totals(layer).mass - before.mass) / before.mass < 1e-4).toBe(true);
  });

  it('produces the same film, wet mass, pooled paint and reached cells as before', () => {
    const layer = makeLayer(BLOB);
    run(layer, 240);
    const state = {
      film: Array.from(layer.film),
      wetMass: Array.from(layer.wetMass),
      pooled: Array.from(layer.pooled),
      reached: Array.from(layer.reached),
      residual: Array.from(layer.residual),
      filmDirty: [layer.filmDirty.x0, layer.filmDirty.y0, layer.filmDirty.x1, layer.filmDirty.y1],
      active: [layer.active.x0, layer.active.y0, layer.active.x1, layer.active.y1],
    };
    expect(fingerprint(state)).toBe('17f4711d-ccdc63b8');
  });

  it('flows the same way for a blob against the edges and with rough cells', () => {
    const layer = makeLayer({ area: { x0: 0, y0: 20, x1: 4, y1: 26 }, thickness: 4 });
    for (let i = 0; i < layer.roughness.length; i++) layer.roughness[i] = (i % 7) / 7;
    for (let i = 0; i < layer.pin.length; i++) layer.pin[i] = 0.2 + (i % 5) * 0.1;
    run(layer, 300);
    expect(
      fingerprint([Array.from(layer.film), Array.from(layer.residual), Array.from(layer.reached)]),
    ).toBe('81db1593-f3ae21a2');
  });
});
