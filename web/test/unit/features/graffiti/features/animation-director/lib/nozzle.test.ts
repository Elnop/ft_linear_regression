import { expect, test, vi } from 'vitest';
import {
  dotJob,
  moveJob,
  pathJob,
} from '@/features/graffiti/features/animation-director/lib/nozzle.ts';
import { fingerprint } from '@test-support/fingerprint.ts';
import { recordingLayer } from '@test-support/recordingLayer.ts';
import { seededRandom } from '@test-support/seededRandom.ts';
import type { Job } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';

const POINTS = [
  { x: 20, y: 20 },
  { x: 220, y: 70 },
  { x: 330, y: 40 },
];

function runToEnd(job: Job, step: number) {
  const positions: number[] = [];
  let updates = 0;
  while (updates < 3000) {
    const finished = job.update(step);
    updates++;
    positions.push(job.position.x, job.position.y);
    if (finished) break;
  }
  return { updates, positions };
}

function frozen(job: Job, tally: { summary: () => unknown }, step: number) {
  return fingerprint({ run: runToEnd(job, step), deposits: tally.summary() });
}

test('a path job with every option given sprays the same way', () => {
  const { layer, tally } = recordingLayer();
  const job = pathJob(layer, POINTS, {
    seed: 5,
    speed: 300,
    width: 12,
    load: 1.5,
    dwell: 40,
    hesitations: 2,
    end: 'blob',
  });
  expect(frozen(job, tally, 1 / 60)).toBe('a27ee82a-c2c39532');
});

test('a path job with its defaults and a seed sprays the same way', () => {
  const { layer, tally } = recordingLayer();
  const job = pathJob(layer, POINTS, { seed: 9 });
  expect(frozen(job, tally, 1 / 30)).toBe('ec3b5217-86a4465f');
});

test('a path job without a seed reads Math.random', () => {
  vi.spyOn(Math, 'random').mockImplementation(seededRandom(3));
  const { layer, tally } = recordingLayer();
  const job = pathJob(layer, POINTS.slice(0, 2), {});
  expect(frozen(job, tally, 1 / 60)).toBe('341ff7b8-6f0745e1');
});

test('a tapered path job ends without a tail', () => {
  const { layer, tally } = recordingLayer();
  const job = pathJob(layer, POINTS.slice(1), { seed: 2, end: 'taper', width: 20 });
  expect(frozen(job, tally, 1 / 60)).toBe('504cb1b2-afe98e15');
});

test('a move job walks the path without depositing', () => {
  const { layer, tally } = recordingLayer();
  const job = moveJob(layer, POINTS, 400);
  const run = runToEnd(job, 1 / 60);
  expect(tally.summary()).toStrictEqual({ film: 0, splat: 0, mist: 0, checksum: 0 });
  expect(fingerprint(run)).toBe('8f2ae342-6d2284a2');
});

test('a dot job with its options sprays the same way', () => {
  const { layer, tally } = recordingLayer();
  const job = dotJob(layer, { x: 50, y: 60 }, { seed: 4, duration: 120, width: 18, load: 2 });
  expect(frozen(job, tally, 1 / 60)).toBe('7bde971a-899fec19');
});

test('a dot job without a seed reads Math.random', () => {
  vi.spyOn(Math, 'random').mockImplementation(seededRandom(8));
  const { layer, tally } = recordingLayer();
  const job = dotJob(layer, { x: 50, y: 60 }, {});
  expect(frozen(job, tally, 1 / 100)).toBe('70a7d69f-c652eab7');
});
