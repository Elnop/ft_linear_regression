import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

type PlainLineProps = {
  line: [Vec2, Vec2];
};

export function PlainLine({ line }: PlainLineProps) {
  return (
    <line className="plain-line" x1={line[0].x} y1={line[0].y} x2={line[1].x} y2={line[1].y} />
  );
}
