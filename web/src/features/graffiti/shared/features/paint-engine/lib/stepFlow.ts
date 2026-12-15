import { settleFlow } from '@/features/graffiti/shared/features/paint-engine/lib/settleFlow.ts';
import { FlowStep } from '@/features/graffiti/shared/features/paint-engine/lib/FlowStep.ts';
import type {
  CellRectangle,
  Layer,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

function flowBounds(layer: Layer): CellRectangle {
  const { active, filmWidth, filmHeight } = layer;
  return {
    x0: Math.max(0, active.x0 - 1),
    x1: Math.min(filmWidth - 1, active.x1 + 1),
    y0: Math.max(0, active.y0 - 1),
    y1: Math.min(filmHeight - 1, active.y1 + 1),
  };
}

function clearDeltas(layer: Layer, { x0, x1, y0, y1 }: CellRectangle) {
  const { filmWidth: width, filmDelta, wetDelta, pooledDelta } = layer;
  for (let y = y0; y <= y1; y++) {
    filmDelta.fill(0, y * width + x0, y * width + x1 + 1);
    wetDelta.fill(0, y * width + x0, y * width + x1 + 1);
    pooledDelta.fill(0, y * width + x0, y * width + x1 + 1);
  }
}

function spread(layer: Layer, deltaSeconds: number, { x0, x1, y0, y1 }: CellRectangle) {
  const { filmWidth: width, filmHeight: height } = layer;
  const step = new FlowStep(layer, deltaSeconds);
  for (let y = y0; y <= Math.min(y1, height - 2); y++) {
    for (let x = x0; x <= x1; x++) step.flowCell(y * width + x, x);
  }
}

export function stepFlow(layer: Layer, deltaSeconds: number): void {
  if (layer.active.empty) return;
  const bounds = flowBounds(layer);
  clearDeltas(layer, bounds);
  spread(layer, deltaSeconds, bounds);
  settleFlow(layer, deltaSeconds, bounds);
  layer.filmDirty.grow(bounds.x0, bounds.y0, bounds.x1, bounds.y1);
}
