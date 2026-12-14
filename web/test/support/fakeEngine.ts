import type { Engine } from '@/features/graffiti/shared/features/paint-engine/types/EngineTypes.ts';

function unsupported(name: string): never {
  throw new Error(`${name} is not part of the fake engine`);
}

export function fakeEngine(width: number, height: number): Engine {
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
