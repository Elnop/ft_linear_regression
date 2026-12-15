import { expect, test, vi } from 'vitest';
import { WallPainter } from '@/features/graffiti/features/animation-director/lib/WallPainter.ts';
import type { Training } from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';
import { fakeRun } from '@test-support/fakeRun.ts';
import { fingerprint } from '@test-support/fingerprint.ts';
import { recordingSurface } from '@test-support/recordingSurface.ts';
import { seededRandom } from '@test-support/seededRandom.ts';

const SAMPLES = [
  { km: 22_000, price: 8_200 },
  { km: 60_000, price: 7_400 },
  { km: 110_000, price: 6_100 },
  { km: 180_000, price: 4_300 },
  { km: 240_000, price: 3_500 },
];

function plan(diverged: boolean): Training {
  const steps = [0, 1, 2, 4].map((iteration, i) => ({
    theta0: 3_000 + i * 1_500,
    theta1: -0.005 * (i + 1),
    iteration,
    cost: 10 - i,
  }));
  return { steps, history: [], diverged };
}

async function paintedWall(instant: boolean, diverged: boolean) {
  vi.spyOn(Math, 'random').mockImplementation(seededRandom(29));
  const { surface, log } = recordingSurface(1280, 720);
  const { run, sleeps } = fakeRun(instant);
  const painter = new WallPainter(surface, SAMPLES);
  const passes: number[] = [];
  await painter.sprayPasses(run, plan(diverged), (pass) => passes.push(pass));
  await painter.redot(run, [3, 0, 2]);
  await painter.stampPoints(run, [1, 4], 300);
  painter.fadeFan(run);
  const { fan, topPoints } = painter.fanLayers;
  painter.wipeFan(run);
  painter.clear(fan.slice(0, 1));
  painter.takeOver({ fan, topPoints });
  painter.fit();
  return {
    log,
    sleeps,
    passes,
    counts: [fan.length, topPoints.length, painter.fanLayers.fan.length],
  };
}

test('a training run is painted pass after pass with the same lines and points', async () => {
  expect(fingerprint(await paintedWall(false, false))).toBe('63e8625b-747f227f');
});

test('an instant run paints the same wall at once', async () => {
  expect(fingerprint(await paintedWall(true, false))).toBe('4fbbc98b-68e63582');
});

test('a diverging run paints its lines in the divergence style', async () => {
  expect(fingerprint(await paintedWall(false, true))).toBe('ddbbacee-6085d17a');
});

test('a line outside the chart paints nothing', async () => {
  const { surface, log } = recordingSurface(1280, 720);
  const painter = new WallPainter(surface, SAMPLES);
  await painter.sprayLine(fakeRun(false).run, {
    thetas: { theta0: 1e9, theta1: 0 },
    kind: 'line',
    duration: 500,
  });
  expect(log).toStrictEqual([]);
});

test('lines of every kind and direction keep their layers and speed', async () => {
  vi.spyOn(Math, 'random').mockImplementation(seededRandom(3));
  const { surface, log } = recordingSurface(1280, 720);
  const painter = new WallPainter(surface, SAMPLES);
  const thetas = { theta0: 8_000, theta1: -0.02 };
  const { run } = fakeRun(false);
  await painter.sprayLine(run, { thetas, kind: 'line', duration: 700 });
  await painter.sprayLine(run, { thetas, kind: 'finalLine', duration: 1_200, reverse: true });
  await painter.sprayLine(run, {
    thetas: { theta0: 2_000, theta1: 0.03 },
    kind: 'diverge',
    duration: 0,
    reverse: true,
  });
  await painter.sprayLine(fakeRun(true).run, { thetas, kind: 'line', duration: 700 });
  expect(fingerprint(log)).toBe('65cc2c65-b95ed485');
});
