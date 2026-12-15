import { fixedChart } from '@test-support/fixedChart.ts';
import { afterEach, expect, test, vi } from 'vitest';
import { createStore } from 'zustand/vanilla';
import { AnimationDirector } from '@/features/graffiti/features/animation-director/lib/AnimationDirector.ts';
import { wallRegions } from '@/features/graffiti/features/animation-director/lib/wallRegions.ts';
import type { Engine } from '@/features/graffiti/shared/features/paint-engine/types/EngineTypes.ts';
import type { AnimationPlayback } from '@/shared/features/animation-playback/AnimationPlaybackTypes.ts';
import {
  IDLE_PLAYBACK,
  IDLE_PLAYBACK_ACTIONS,
} from '@/shared/features/animation-playback/AnimationPlaybackStateConfig.ts';
import type { Scene } from '@/shared/features/scene/types/SceneTypes.ts';

function unsupported(name: string): never {
  throw new Error(`${name} is not part of the fake engine`);
}

function fakeEngine(width: number, height: number): Engine {
  const resizeListeners = new Set<() => void>();
  return {
    width,
    height,
    ready: Promise.resolve(),
    createLayer: () => unsupported('createLayer'),
    detachedLayer: () => unsupported('detachedLayer'),
    spray: () => unsupported('spray'),
    fadeLayer: () => unsupported('fadeLayer'),
    removeLayer: () => unsupported('removeLayer'),
    clear: () => unsupported('clear'),
    adopt: () => unsupported('adopt'),
    nozzle: () => null,
    hold: () => {},
    reanchor: () => {},
    onResize: (listener) => {
      resizeListeners.add(listener);
      return () => resizeListeners.delete(listener);
    },
    onActivity: () => () => false,
    destroy: () => resizeListeners.clear(),
  };
}

function fakeScene(width: number, height: number, rem: number): Scene {
  return {
    width,
    height,
    rem,
    wide: true,
    padding: rem,
    chart: fixedChart,
    title: { rectangle: { x: 0, y: 0, width, height: 4 * rem }, em: rem, lines: [] },
    dashboardTop: 0,
  };
}

const cleanups: (() => void)[] = [];

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) cleanup();
});

function setup() {
  const engine = fakeEngine(1280, 720);
  const reanchor = vi.spyOn(engine, 'reanchor');
  const playback = createStore<AnimationPlayback>()(() => ({
    ...IDLE_PLAYBACK,
    ...IDLE_PLAYBACK_ACTIONS,
  }));
  const regression = { reset: () => {}, restart: () => {}, show: () => {}, finish: () => {} };
  const scene = createStore<Scene>()(() => fakeScene(engine.width, engine.height, 16));
  const director = new AnimationDirector(
    engine,
    { playback, regression, samples: [], reducedMotion: false },
    scene,
  );
  cleanups.push(() => {
    director.destroy();
    engine.destroy();
  });
  return { engine, reanchor, scene, director };
}

test('a root font size change re-anchors the wall to the new regions', () => {
  const { engine, reanchor, scene } = setup();
  const before = wallRegions(engine.width, engine.height);
  document.documentElement.style.fontSize = '20px';
  scene.setState(fakeScene(engine.width, engine.height, 20), true);
  const after = wallRegions(engine.width, engine.height);
  expect(after).not.toStrictEqual(before);
  expect(reanchor.mock.calls).toStrictEqual([[after]]);
});

test('a scene change that keeps rem does not re-anchor, and destroy stops listening', () => {
  const { engine, reanchor, scene, director } = setup();
  scene.setState(fakeScene(engine.width, engine.height, 16), true);
  expect(reanchor).not.toHaveBeenCalled();
  director.destroy();
  scene.setState(fakeScene(engine.width, engine.height, 20), true);
  expect(reanchor).not.toHaveBeenCalled();
});
