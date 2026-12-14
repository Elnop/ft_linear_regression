import type {
  Layer,
  LayerOptions,
  Regions,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Nozzle } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';
import type { Surface } from '@/features/graffiti/shared/features/paint-engine/types/SurfaceTypes.ts';

export type Engine = Surface & {
  readonly ready: Promise<void>;
  detachedLayer: (options: LayerOptions) => Layer;
  adopt: (layers: Layer[], options?: { keep?: Layer[]; fadeMs?: number }) => void;
  hold: () => void;
  reanchor: (regions: Regions) => void;
  nozzle: () => Nozzle | null;
  onResize: (listener: () => void) => () => void;
  onActivity: (listener: () => void) => () => void;
  destroy: () => void;
};

export type EngineState = { engine: Engine | null; failed: boolean };
