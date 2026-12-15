import { expect, test, vi } from 'vitest';
import { drawMist } from '@/features/graffiti/features/spray-can/lib/drawMist.ts';
import { fingerprint } from '@test-support/fingerprint.ts';
import { seededRandom } from '@test-support/seededRandom.ts';

const OPTIONS = { from: { x: 20, y: 30 }, to: { x: 210, y: 120 }, color: '#ff2bd6', canWidth: 90 };

function paintedCanvas() {
  const canvas = document.createElement('canvas');
  canvas.width = 300;
  canvas.height = 200;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('no 2d context');
  drawMist(context, OPTIONS);
  return context;
}

test('the mist draws a glow and 26 specks with five draws each', () => {
  const random = vi.spyOn(Math, 'random').mockImplementation(seededRandom(21));
  const context = paintedCanvas();
  expect(random).toHaveBeenCalledTimes(26 * 5);
  expect(context.globalAlpha).toBe(1);
  expect(context.fillStyle).toBe('#ff2bd6');
});

test('the mist paints the same pixels as before', () => {
  vi.spyOn(Math, 'random').mockImplementation(seededRandom(21));
  const pixels = paintedCanvas().getImageData(0, 0, 300, 200).data;
  expect(fingerprint(Array.from(pixels))).toBe('70632ba2-e2724a3c');
});
