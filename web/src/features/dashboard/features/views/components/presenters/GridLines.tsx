import type { Segment } from '@/features/dashboard/features/views/types/AxisLayoutTypes.ts';

type GridLinesProps = {
  segments: Segment[];
};

export function GridLines({ segments }: GridLinesProps) {
  return segments.map(({ key, ...segment }) => (
    <line key={`${segment.x1}-${segment.y1}-${key}`} {...segment} />
  ));
}
