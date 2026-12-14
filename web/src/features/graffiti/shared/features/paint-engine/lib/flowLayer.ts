import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import { stepFlow } from '@/features/graffiti/shared/features/paint-engine/lib/stepFlow.ts';
import {
  DRY_GLOSS,
  FLOW_STEP,
} from '@/features/graffiti/shared/features/paint-engine/FlowConfig.ts';

export function flowLayer(layer: Layer, deltaSeconds: number): void {
  const stepCount = Math.max(2, Math.ceil(deltaSeconds / FLOW_STEP));
  for (let step = 0; step < stepCount; step++) stepFlow(layer, deltaSeconds / stepCount);
  layer.gloss = Math.max(DRY_GLOSS, layer.gloss - deltaSeconds * 0.08);
}
