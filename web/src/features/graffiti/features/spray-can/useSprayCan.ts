import { useEffect, useRef } from 'react';
import { SprayCanLoop } from '@/features/graffiti/features/spray-can/lib/SprayCanLoop.ts';
import type { Engine } from '@/features/graffiti/shared/features/paint-engine/types/EngineTypes.ts';
import { prefersReducedMotion } from '@/shared/features/scroll/lib/prefersReducedMotion.ts';

export function useSprayCan(engine: Engine | null) {
  const box = useRef<HTMLDivElement>(null);
  const mist = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!engine || prefersReducedMotion()) return;
    return new SprayCanLoop(engine, box.current!, mist.current!).start();
  }, [engine]);

  return { box, mist };
}
