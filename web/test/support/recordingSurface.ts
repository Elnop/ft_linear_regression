import { recordingLayer } from '@test-support/recordingLayer.ts';
import type {
  Layer,
  LayerOptions,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Job } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';
import type { Surface } from '@/features/graffiti/shared/features/paint-engine/types/SurfaceTypes.ts';

const MAX_UPDATES = 5000;

function runToEnd(job: Job, step: number) {
  let updates = 0;
  while (updates < MAX_UPDATES && !job.update(step)) updates++;
  return { updates, position: { ...job.position } };
}

class RecordingSurface implements Surface {
  readonly width: number;
  readonly height: number;
  readonly log: unknown[] = [];
  private readonly tallies = new Map<Layer, ReturnType<typeof recordingLayer>['tally']>();

  private label(layer: Layer): number {
    return [...this.tallies.keys()].indexOf(layer);
  }

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  createLayer(options: LayerOptions): Layer {
    const { layer, tally } = recordingLayer(options);
    this.tallies.set(layer, tally);
    this.log.push(['createLayer', this.label(layer), options]);
    return layer;
  }

  spray(job: Job, instant = false): Promise<void> {
    const { updates, position } = runToEnd(job, instant ? 1 / 120 : 1 / 60);
    const deposits = this.tallies.get(job.layer)?.summary();
    this.log.push(['spray', this.label(job.layer), instant, updates, position, deposits]);
    return Promise.resolve();
  }

  fadeLayer(layer: Layer, opacity: number, durationMs: number, gray?: number): Promise<void> {
    this.log.push(['fadeLayer', this.label(layer), opacity, durationMs, gray]);
    return Promise.resolve();
  }

  removeLayer(layer: Layer): void {
    this.log.push(['removeLayer', this.label(layer)]);
  }

  clear(keep: Layer[] = []): void {
    this.log.push(['clear', keep.map((layer) => this.label(layer))]);
  }
}

export function recordingSurface(width: number, height: number) {
  const surface = new RecordingSurface(width, height);
  return { surface, log: surface.log };
}
