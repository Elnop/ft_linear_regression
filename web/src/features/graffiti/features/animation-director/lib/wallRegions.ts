import { readRem } from '@/shared/features/scene/lib/readRem.ts';
import { sceneFor } from '@/shared/features/scene/lib/sceneFor.ts';
import type { Regions } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';

export function wallRegions(width: number, height: number): Regions {
  const { chart, title } = sceneFor(width, height, readRem());
  return { chart: chart.area, title: title.rectangle };
}
