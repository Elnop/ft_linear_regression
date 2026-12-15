import type {
  LinePass,
  LineSegment,
} from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';
import type { SprayPathOptions } from '@/features/graffiti/features/animation-director/types/NozzleTypes.ts';
import { NOMINAL_SPEED } from '@/features/graffiti/features/animation-director/configs/NozzleConfig.ts';
import { STYLE } from '@/features/graffiti/features/animation-director/configs/StyleConfig.ts';

export function lineJobOptions(
  pass: LinePass,
  [start, end]: LineSegment,
  instant: boolean,
): SprayPathOptions {
  const style = STYLE[pass.kind];
  const seconds = Math.max(0.05, pass.duration / 1000);
  const speed = instant
    ? NOMINAL_SPEED
    : (Math.hypot(end.x - start.x, end.y - start.y) / seconds) * STYLE.speedMargin;
  return {
    speed,
    width: style.width,
    load: (style.thickness * speed) / NOMINAL_SPEED,
    dwell: (style.dwell * NOMINAL_SPEED) / speed,
    hesitations: style.hesitations,
    end: pass.kind === 'finalLine' ? 'blob' : 'taper',
  };
}
