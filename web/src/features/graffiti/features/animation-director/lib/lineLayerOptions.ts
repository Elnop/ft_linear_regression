import type {
  LineKind,
  LineSegment,
} from '@/features/graffiti/features/animation-director/types/AnimationDirectorTypes.ts';
import {
  COLORS,
  DRIP_ROOM,
  STYLE,
} from '@/features/graffiti/features/animation-director/configs/StyleConfig.ts';
import type { LayerOptions } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

type WallSize = { width: number; height: number };

function lineBounds(kind: LineKind, [start, end]: LineSegment, wall: WallSize): Rectangle {
  const padding = STYLE[kind].width * 2;
  const x0 = Math.max(0, Math.min(start.x, end.x) - padding);
  const y0 = Math.max(0, Math.min(start.y, end.y) - padding);
  const x1 = Math.min(wall.width, Math.max(start.x, end.x) + padding);
  const y1 = Math.min(wall.height, Math.max(start.y, end.y) + padding + DRIP_ROOM[kind]);
  return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
}

export function lineLayerOptions(
  kind: LineKind,
  segment: LineSegment,
  wall: WallSize,
  chart: ChartMapping,
): LayerOptions {
  return {
    color: kind === 'diverge' ? COLORS.diverge : COLORS.line,
    z: 1,
    bounds: lineBounds(kind, segment, wall),
    anchor: { region: 'chart', from: chart.area },
  };
}
