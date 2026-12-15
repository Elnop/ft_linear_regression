import { CAN_SIZE } from '@/features/graffiti/features/spray-can/configs/CanSizeConfig.ts';

export function canWidthFor(sceneWidth: number) {
  return Math.max(CAN_SIZE.minimum, Math.min(CAN_SIZE.maximum, sceneWidth * CAN_SIZE.sceneRatio));
}
