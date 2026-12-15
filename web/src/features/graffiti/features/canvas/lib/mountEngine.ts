import { PaintEngine } from '@/features/graffiti/features/canvas/lib/PaintEngine.ts';
import { engineActions } from '@/features/graffiti/shared/features/paint-engine/engineStore.ts';

function createEngine(element: HTMLElement, wallUrl: string): PaintEngine | null {
  try {
    return new PaintEngine(element, wallUrl);
  } catch (error) {
    engineActions.fail(error);
    return null;
  }
}

function publishWhenReady(engine: PaintEngine): () => void {
  let alive = true;
  engine.ready.then(
    () => {
      if (alive) engineActions.publish(engine);
    },
    (error: unknown) => {
      if (alive) engineActions.fail(error);
    },
  );
  return () => {
    alive = false;
    engineActions.publish(null);
    engine.destroy();
  };
}

export function mountEngine(element: HTMLElement, wallUrl: string): () => void {
  const engine = createEngine(element, wallUrl);
  return engine ? publishWhenReady(engine) : () => {};
}
