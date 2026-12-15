import { expect, test, vi } from 'vitest';
import { paintTitle } from '@/features/graffiti/features/animation-director/lib/paintTitle.ts';
import { fakeRun } from '@test-support/fakeRun.ts';
import { fingerprint } from '@test-support/fingerprint.ts';
import { recordingSurface } from '@test-support/recordingSurface.ts';
import { seededRandom } from '@test-support/seededRandom.ts';

test('the title is painted letter by letter with the same sweeps and stamps', async () => {
  vi.spyOn(Math, 'random').mockImplementation(seededRandom(17));
  const { surface, log } = recordingSurface(1280, 720);
  const title = await paintTitle(surface, fakeRun(false).run);
  expect(title.hex).toBe('#ff2bd6');
  expect(log.length).toBeGreaterThan(20);
  expect(fingerprint(log)).toBe('1a5f6554-d82c1838');
});

test('an instant run sweeps the same letters in one go', async () => {
  vi.spyOn(Math, 'random').mockImplementation(seededRandom(5));
  const narrow = recordingSurface(700, 900);
  await paintTitle(narrow.surface, fakeRun(true).run);
  expect(fingerprint(narrow.log)).toBe('bfb55b88-f9bb0edc');
});
