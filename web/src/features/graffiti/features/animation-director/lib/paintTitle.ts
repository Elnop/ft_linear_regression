import { letterLines } from '@/features/graffiti/features/animation-director/lib/letterLines.ts';
import { randomSeed } from '@/features/graffiti/features/animation-director/lib/randomSeed.ts';
import { TitleBrush } from '@/features/graffiti/features/animation-director/lib/TitleBrush.ts';
import { titleLayerOptions } from '@/features/graffiti/features/animation-director/lib/titleLayerOptions.ts';
import type { Run } from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Surface } from '@/features/graffiti/shared/features/paint-engine/types/SurfaceTypes.ts';
import { mulberry32 } from '@/features/graffiti/shared/features/random/lib/mulberry32.ts';
import { readRem } from '@/shared/features/scene/lib/readRem.ts';
import { sceneFor } from '@/shared/features/scene/lib/sceneFor.ts';
import { titleLetters } from '@/shared/features/scene/lib/titleLetters.ts';

export async function paintTitle(engine: Surface, run: Run): Promise<Layer> {
  const layout = sceneFor(engine.width, engine.height, readRem()).title;
  const random = mulberry32(randomSeed());
  const layer = engine.createLayer(titleLayerOptions(layout));
  const brush = new TitleBrush(engine, layer, layout.em, run.instant);
  for (const line of letterLines(titleLetters(layout, random))) await brush.paintLine(line, random);
  return layer;
}
