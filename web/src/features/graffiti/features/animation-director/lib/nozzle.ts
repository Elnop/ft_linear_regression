import { DotJob } from '@/features/graffiti/features/animation-director/lib/DotJob.ts';
import { PathJob } from '@/features/graffiti/features/animation-director/lib/PathJob.ts';
import { SampledPath } from '@/features/graffiti/features/animation-director/lib/SampledPath.ts';
import type {
  SprayDotOptions,
  SprayPathOptions,
} from '@/features/graffiti/features/animation-director/types/NozzleTypes.ts';
import type { Layer } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { Job } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

export function pathJob(layer: Layer, points: Vec2[], options: SprayPathOptions): Job {
  return new PathJob(layer, points, options);
}

export function moveJob(layer: Layer, points: Vec2[], speed: number): Job {
  const path = new SampledPath(points);
  const position = { ...points[0] };
  let travelled = 0;
  return {
    layer,
    position,
    update(deltaSeconds) {
      travelled = Math.min(path.length, travelled + speed * deltaSeconds);
      const point = path.at(travelled);
      position.x = point.x;
      position.y = point.y;
      return travelled >= path.length;
    },
  };
}

export function dotJob(layer: Layer, center: Vec2, options: SprayDotOptions): Job {
  return new DotJob(layer, center, options);
}
