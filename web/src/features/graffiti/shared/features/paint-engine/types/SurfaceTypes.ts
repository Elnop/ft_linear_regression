import type {
  Layer,
  LayerOptions,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Job } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';

export type Surface = {
  readonly width: number;
  readonly height: number;
  createLayer: (options: LayerOptions) => Layer;
  spray: (job: Job, instant?: boolean) => Promise<void>;
  fadeLayer: (layer: Layer, opacity: number, durationMs: number, gray?: number) => Promise<void>;
  removeLayer: (layer: Layer) => void;
  clear: (keep?: Layer[]) => void;
};
