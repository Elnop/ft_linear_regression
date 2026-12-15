import { expect, test, vi } from 'vitest';
import { GlRenderer } from '@/features/graffiti/features/canvas/lib/GlRenderer.ts';
import type {
  DirtyArea,
  Layer,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

type GlOptions = { failShader?: boolean; failLink?: boolean };

function describeArgument(argument: unknown, identities: Map<object, string>): unknown {
  if (argument instanceof Float32Array || argument instanceof Uint8Array) {
    return `${argument.constructor.name}:${argument.length}:${fingerprint(Array.from(argument))}`;
  }
  if (typeof argument !== 'object' || argument === null) return argument;
  if (!identities.has(argument)) identities.set(argument, `object#${identities.size}`);
  return identities.get(argument);
}

function recordedCanvas(options: GlOptions = {}) {
  const canvas = document.createElement('canvas');
  const real = canvas.getContext('webgl2');
  if (!real) throw new Error('WebGL2 unavailable in the test browser');
  const overrides = new Map<string, () => unknown>();
  if (options.failShader) {
    overrides.set('getShaderParameter', () => false);
    overrides.set('getShaderInfoLog', () => 'shader log');
  }
  if (options.failLink) {
    overrides.set('getProgramParameter', () => false);
    overrides.set('getProgramInfoLog', () => 'program log');
  }
  const calls: unknown[][] = [];
  const identities = new Map<object, string>();
  const gl = new Proxy(real, {
    get(target, name) {
      const value: unknown = Reflect.get(target, name);
      if (typeof value !== 'function' || typeof name !== 'string') return value;
      return (...args: unknown[]) => {
        calls.push([name, ...args.map((argument) => describeArgument(argument, identities))]);
        const override = overrides.get(name);
        if (override) return override();
        const result: unknown = Reflect.apply(value, target, args);
        return result;
      };
    },
  });
  const getContext = vi.spyOn(canvas, 'getContext').mockReturnValue(gl);
  return { canvas, calls, getContext };
}

class FakeDirtyArea implements DirtyArea {
  x0: number;
  y0: number;
  x1: number;
  y1: number;

  constructor(x0: number, y0: number, x1: number, y1: number) {
    this.x0 = x0;
    this.y0 = y0;
    this.x1 = x1;
    this.y1 = y1;
  }

  static empty(): FakeDirtyArea {
    return new FakeDirtyArea(Infinity, Infinity, -Infinity, -Infinity);
  }

  get empty(): boolean {
    return this.x1 < this.x0;
  }

  grow(): void {}

  reset(): void {
    this.x0 = Infinity;
    this.y0 = Infinity;
    this.x1 = -Infinity;
    this.y1 = -Infinity;
  }
}

function fakeLayer(id: number, opacity: number, dirty: boolean): Layer {
  return {
    id,
    bounds: { x: 0, y: 0, width: 8, height: 6 },
    hex: '#ff2bd6',
    color: [1, 0.17, 0.84],
    z: 0,
    anchor: undefined,
    shown: { x: 10, y: 20, width: 80, height: 60 },
    opacity,
    gray: 0.25,
    gloss: 0.5,
    filmWidth: 8,
    filmHeight: 6,
    film: Float32Array.from({ length: 48 }, (_, i) => i * 0.5),
    wetMass: new Float32Array(48),
    pooled: Float32Array.from({ length: 48 }, (_, i) => i * 0.25),
    residual: new Float32Array(48),
    pin: new Float32Array(48),
    roughness: new Float32Array(48),
    reached: new Uint8Array(48),
    filmDelta: new Float32Array(48),
    wetDelta: new Float32Array(48),
    pooledDelta: new Float32Array(48),
    mistWidth: 8,
    mistHeight: 6,
    mist: Uint8Array.from({ length: 48 }, (_, i) => i * 5),
    active: FakeDirtyArea.empty(),
    filmDirty: dirty ? new FakeDirtyArea(-2, 1, 9, 4) : FakeDirtyArea.empty(),
    mistDirty: dirty ? new FakeDirtyArea(1, 0, 6, 5) : FakeDirtyArea.empty(),
    wet: false,
    depositFilm: () => {},
    depositSplat: () => {},
    depositMist: () => {},
    follow: () => {},
    shownColor: () => [0.5, 0.25, 0.125],
    dry: () => {},
  };
}

async function wallImage() {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 20;
  const image = new Image();
  image.src = canvas.toDataURL();
  await image.decode();
  return image;
}

test('the renderer asks for a premultiplied WebGL2 context', () => {
  const { canvas, getContext } = recordedCanvas();
  expect(new GlRenderer(canvas)).toBeInstanceOf(GlRenderer);
  expect(getContext.mock.calls).toStrictEqual([
    ['webgl2', { alpha: true, antialias: false, premultipliedAlpha: true }],
  ]);
});

test('the renderer needs WebGL2', () => {
  const canvas = document.createElement('canvas');
  vi.spyOn(canvas, 'getContext').mockReturnValue(null);
  expect(() => new GlRenderer(canvas)).toThrow('WebGL2 unavailable');
});

test('a shader that does not compile reports its log', () => {
  const { canvas } = recordedCanvas({ failShader: true });
  expect(() => new GlRenderer(canvas)).toThrow('shader log');
});

test('a program that does not link reports its log', () => {
  const { canvas } = recordedCanvas({ failLink: true });
  expect(() => new GlRenderer(canvas)).toThrow('program log');
});

test('the renderer issues the same GL calls over its whole life', async () => {
  const { canvas, calls } = recordedCanvas();
  const renderer = new GlRenderer(canvas);
  const wall = await wallImage();
  renderer.resize(300, 200);
  const first = fakeLayer(1, 1, true);
  const hidden = fakeLayer(2, 0, true);
  renderer.render([first]);
  renderer.setWall(wall);
  renderer.setWall(wall);
  renderer.render([first, hidden, fakeLayer(1, 0.5, false)]);
  renderer.render([fakeLayer(3, 1, true)]);
  renderer.release(hidden);
  renderer.release(hidden);
  renderer.destroy();
  expect(calls).toHaveLength(257);
  expect(fingerprint(calls)).toBe('68867706-859fd620');
});
