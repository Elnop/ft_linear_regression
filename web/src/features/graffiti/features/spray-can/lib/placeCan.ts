import { HOLE, VIEW_WIDTH } from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';
import type { CanPose } from '@/features/graffiti/features/spray-can/SprayCanTypes.ts';
import type { Nozzle } from '@/features/graffiti/shared/features/paint-engine/types/SprayTypes.ts';

export function placeCan(
  element: HTMLElement,
  pose: CanPose,
  nozzle: Nozzle | null,
  canWidth: number,
) {
  const scale = canWidth / VIEW_WIDTH;
  const holeX = HOLE.x * scale;
  const holeY = HOLE.y * scale;
  element.style.width = `${canWidth}px`;
  element.style.transformOrigin = `${holeX}px ${holeY}px`;
  const shiftX = pose.x - holeX;
  const shiftY = pose.y - holeY + pose.rattle * 2;
  element.style.transform = `translate(${shiftX}px, ${shiftY}px) rotate(${pose.angle}deg)`;
  element.classList.toggle('pressed', pose.spraying);
  element.classList.toggle('gone', nozzle !== null && !nozzle.followable);
}
