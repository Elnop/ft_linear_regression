import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { PaintWallContainer } from '@/features/graffiti/features/canvas/PaintWallContainer.tsx';

test('it paints a canvas over the wall and removes it when unmounted', async () => {
  const screen = await render(<PaintWallContainer />);
  expect(document.querySelectorAll('.wall-paint > canvas')).toHaveLength(1);
  expect(document.querySelector('.wall-backdrop')?.getAttribute('aria-hidden')).toBe('true');
  expect(document.querySelector('.wall-paint')?.getAttribute('aria-hidden')).toBe('true');
  await screen.unmount();
  expect(document.querySelectorAll('canvas')).toHaveLength(0);
});

test('without WebGL2 it reports the failure and draws nothing', async () => {
  const report = vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  await render(<PaintWallContainer />);
  expect(report).toHaveBeenCalledTimes(1);
  expect(document.querySelectorAll('.wall-paint > canvas')).toHaveLength(0);
});
