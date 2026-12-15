import {
  DRY_TIME,
  MIN_MOBILITY,
} from '@/features/graffiti/shared/features/paint-engine/FlowConfig.ts';
import type {
  CellRectangle,
  Layer,
} from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

function settleCell(layer: Layer, deltaSeconds: number, i: number) {
  let thickness = layer.film[i] + layer.filmDelta[i];
  if (thickness < 1e-6) thickness = 0;
  let mass = layer.wetMass[i] + layer.wetDelta[i];
  if (thickness === 0 || mass < 0) mass = 0;
  mass *= 1 - deltaSeconds / (DRY_TIME * (0.4 + 0.6 * Math.min(thickness, 3)));
  layer.film[i] = thickness;
  layer.wetMass[i] = mass;
  layer.pooled[i] = Math.min(thickness, Math.max(0, layer.pooled[i] + layer.pooledDelta[i]));
  return mass > MIN_MOBILITY * thickness && thickness > layer.residual[i];
}

export function settleFlow(layer: Layer, deltaSeconds: number, { x0, x1, y0, y1 }: CellRectangle) {
  layer.active.reset();
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if (settleCell(layer, deltaSeconds, y * layer.filmWidth + x)) layer.active.grow(x, y, x, y);
    }
  }
}
