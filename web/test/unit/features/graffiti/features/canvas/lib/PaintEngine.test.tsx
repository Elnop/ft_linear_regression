import { afterEach, expect, test, vi } from 'vitest';
import { PaintEngine } from '@/features/graffiti/features/canvas/lib/PaintEngine.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Job } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';

const TEXTURES_PER_LAYER = 3;
const engines: PaintEngine[] = [];

function wallUrl(): string {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 20;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('no 2d context');
  context.fillStyle = '#556677';
  context.fillRect(0, 0, 32, 20);
  return canvas.toDataURL();
}

function frame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

async function readyEngine() {
  const container = document.createElement('div');
  container.style.width = '240px';
  container.style.height = '160px';
  document.body.appendChild(container);
  const engine = new PaintEngine(container, wallUrl());
  engines.push(engine);
  await engine.ready;
  await frame();
  await frame();
  return engine;
}

function lingeringJob(layer: Layer): Job {
  return { layer, position: { x: 5, y: 6 }, update: () => false };
}

async function settled(promise: Promise<void>) {
  let done = false;
  void promise.then(() => (done = true));
  await new Promise((resolve) => setTimeout(resolve, 20));
  return done;
}

afterEach(() => {
  for (const engine of engines.splice(0)) engine.destroy();
  document.body.replaceChildren();
});

test('a layer cannot be created before the wall is loaded', () => {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const engine = new PaintEngine(container, wallUrl());
  engines.push(engine);
  expect(() => engine.createLayer({ color: '#ff2bd6' })).toThrow('PaintEngine used before ready');
});

test('adopting without a fade releases the leaving layers and settles their jobs', async () => {
  const engine = await readyEngine();
  const kept = engine.createLayer({ color: '#ff2bd6', z: 1 });
  const leaving = engine.createLayer({ color: '#00ffaa', z: 2 });
  const droppedJob = engine.spray(lingeringJob(leaving));
  const keptJob = engine.spray(lingeringJob(kept));
  await frame();
  await frame();
  const release = vi.spyOn(WebGL2RenderingContext.prototype, 'deleteTexture');
  const incoming = engine.detachedLayer({ color: '#3355ff', z: 3 });

  engine.adopt([incoming], { keep: [kept] });

  expect(release).toHaveBeenCalledTimes(TEXTURES_PER_LAYER);
  expect(await settled(droppedJob)).toBe(true);
  expect(await settled(keptJob)).toBe(false);
  expect(incoming.opacity).toBe(1);
  expect(engine.nozzle()?.color).toBe('#ff2bd6');
});

test('adopting with a fade hides the new layers and removes the leaving ones last', async () => {
  const engine = await readyEngine();
  const leaving = engine.createLayer({ color: '#00ffaa' });
  await frame();
  await frame();
  const release = vi.spyOn(WebGL2RenderingContext.prototype, 'deleteTexture');
  const incoming = engine.detachedLayer({ color: '#3355ff', opacity: 0.8 });

  engine.adopt([incoming], { fadeMs: 60 });

  expect(incoming.opacity).toBe(0);
  expect(release).not.toHaveBeenCalled();
  await vi.waitFor(() => expect(release).toHaveBeenCalledTimes(TEXTURES_PER_LAYER));
  expect(leaving.opacity).toBe(0);
  expect(incoming.opacity).toBe(0.8);
});

test('clear keeps only the requested layers and keeps their jobs', async () => {
  const engine = await readyEngine();
  const kept = engine.createLayer({ color: '#ff2bd6' });
  const dropped = engine.createLayer({ color: '#00ffaa' });
  const keptJob = engine.spray(lingeringJob(kept));
  const droppedJob = engine.spray(lingeringJob(dropped));
  engine.clear([kept]);
  expect(await settled(droppedJob)).toBe(true);
  expect(await settled(keptJob)).toBe(false);
});

test('an instant spray runs the whole job at once', async () => {
  const engine = await readyEngine();
  const layer = engine.createLayer({ color: '#ff2bd6' });
  let steps = 0;
  await engine.spray({ layer, position: { x: 0, y: 0 }, update: () => ++steps >= 5 }, true);
  expect(steps).toBe(5);
  expect(engine.nozzle()).toBeNull();
});
