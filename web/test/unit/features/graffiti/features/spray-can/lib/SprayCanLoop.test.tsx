import { expect, test, vi } from 'vitest';
import { SprayCanLoop } from '@/features/graffiti/features/spray-can/lib/SprayCanLoop.ts';
import type { Nozzle } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';

const SPRAYING: Nozzle = { x: 400, y: 300, color: '#ff2bd6', followable: true };

function setup(nozzle: Nozzle | null) {
  const frames: FrameRequestCallback[] = [];
  vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation((callback) =>
    frames.push(callback),
  );
  vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(() => {});
  vi.spyOn(performance, 'now').mockReturnValue(0);
  const listeners: (() => void)[] = [];
  const engine = {
    nozzle: () => nozzle,
    onActivity: (listener: () => void) => {
      listeners.push(listener);
      return () => {};
    },
  };
  const element = document.createElement('div');
  const loop = new SprayCanLoop(engine, element, document.createElement('canvas'));
  return { frames, element, stop: loop.start() };
}

test('the can takes the nozzle color, presses and moves while the nozzle sprays', () => {
  const { frames, element, stop } = setup(SPRAYING);
  expect(frames).toHaveLength(1);
  frames[0](16);
  expect(element.style.getPropertyValue('--paint')).toBe('#ff2bd6');
  expect(element.classList.contains('pressed')).toBe(true);
  expect(element.classList.contains('gone')).toBe(false);
  expect(element.style.transform).toMatch(/^translate\(.+px, .+px\) rotate\(.+deg\)$/u);
  expect(frames).toHaveLength(2);
  stop();
});

test('a crowd of jobs hides the can', () => {
  const { frames, element, stop } = setup({ ...SPRAYING, followable: false });
  frames[0](16);
  expect(element.classList.contains('gone')).toBe(true);
  expect(element.classList.contains('pressed')).toBe(false);
  stop();
});

test('a long pause between two frames is clamped to 50 ms', () => {
  const { frames, element, stop } = setup(SPRAYING);
  frames[0](10_000);
  const clamped = element.style.transform;
  const second = setup(SPRAYING);
  second.frames[0](50);
  expect(clamped).toBe(second.element.style.transform);
  stop();
  second.stop();
});
