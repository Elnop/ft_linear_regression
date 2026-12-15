import { expect, test } from 'vitest';
import { fingerprint } from '@test-support/fingerprint.ts';
import { Scheduler } from '@/features/graffiti/features/canvas/lib/Scheduler.ts';
import type {
  DirtyArea,
  Layer,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Job } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';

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

const INERT_OPERATIONS = {
  depositFilm: () => {},
  depositSplat: () => {},
  depositMist: () => {},
  follow: () => {},
  shownColor: () => COLOR,
  dry: () => {},
};

function fakeLayer(): Layer {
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
    ...INERT_OPERATIONS,
  };
}

function job(owner: Layer, seconds: number): Job & { elapsed: number } {
  return {
    layer: owner,
    position: { x: 0, y: 0 },
    elapsed: 0,
    update(deltaSeconds) {
      this.elapsed += deltaSeconds;
      return this.elapsed >= seconds;
    },
  };
}

async function settled(promise: Promise<void>) {
  let done = false;
  void promise.then(() => (done = true));
  await new Promise((resolve) => setImmediate(resolve));
  return done;
}

test('a job advances once per tick and settles when it ends', async () => {
  const scheduler = new Scheduler();
  const running = job(fakeLayer(), 0.25);
  const promise = scheduler.run(running);
  scheduler.advanceJobs(0.1);
  expect(running.elapsed).toBe(0.1);
  expect(await settled(promise)).toBe(false);
  scheduler.advanceJobs(0.2);
  expect(await settled(promise)).toBe(true);
  expect(scheduler.busy).toBe(false);
});

test('the current job is the last one started', () => {
  const scheduler = new Scheduler();
  const first = job(fakeLayer(), 1);
  const second = job(fakeLayer(), 1);
  void scheduler.run(first);
  void scheduler.run(second);
  expect(scheduler.currentJob).toBe(second);
  expect(scheduler.jobCount).toBe(2);
});

test('a tween eases to its target and settles', async () => {
  const scheduler = new Scheduler();
  const target = fakeLayer();
  target.opacity = 0;
  const promise = scheduler.fade(target, { opacity: 1, gray: 0.5 }, 0.4);
  expect(scheduler.advanceTweens(0.2)).toBe(true);
  expect(target.opacity > 0 && target.opacity < 1).toBe(true);
  scheduler.advanceTweens(0.3);
  expect(target.opacity).toBe(1);
  expect(target.gray).toBe(0.5);
  expect(await settled(promise)).toBe(true);
  expect(scheduler.advanceTweens(0.1)).toBe(false);
});

test('a new fade on the same layer settles the previous one', async () => {
  const scheduler = new Scheduler();
  const target = fakeLayer();
  const first = scheduler.fade(target, { opacity: 0, gray: 0 }, 1);
  void scheduler.fade(target, { opacity: 1, gray: 0 }, 1);
  expect(await settled(first)).toBe(true);
  scheduler.cancelFade(target);
  expect(scheduler.busy).toBe(false);
});

test('keepOnly drops the work of the other layers and settles it', async () => {
  const scheduler = new Scheduler();
  const kept = fakeLayer();
  const dropped = fakeLayer();
  const keptJob = scheduler.run(job(kept, 1));
  const droppedJob = scheduler.run(job(dropped, 1));
  const droppedTween = scheduler.fade(dropped, { opacity: 0, gray: 0 }, 1);
  scheduler.keepOnly((owner) => owner === kept);
  expect(await settled(droppedJob)).toBe(true);
  expect(await settled(droppedTween)).toBe(true);
  expect(await settled(keptJob)).toBe(false);
  expect(scheduler.jobCount).toBe(1);
});

test('a tween follows the smoothstep curve step by step', () => {
  const scheduler = new Scheduler();
  const target = fakeLayer();
  target.opacity = 0.2;
  target.gray = 1;
  void scheduler.fade(target, { opacity: 0.8, gray: 0 }, 1);
  const trace: number[] = [];
  for (let step = 0; step < 5; step++) {
    scheduler.advanceTweens(0.25);
    trace.push(target.opacity, target.gray);
  }
  expect(fingerprint(trace)).toBe('283d94af-8c750869');
  expect(scheduler.busy).toBe(false);
});
