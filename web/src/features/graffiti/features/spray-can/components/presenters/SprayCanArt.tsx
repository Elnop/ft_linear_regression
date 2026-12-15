import { CanActuator } from '@/features/graffiti/features/spray-can/components/presenters/CanActuator.tsx';
import { CanBodyArt } from '@/features/graffiti/features/spray-can/components/presenters/CanBodyArt.tsx';
import { CanFinish } from '@/features/graffiti/features/spray-can/components/presenters/CanFinish.tsx';
import { CanGradients } from '@/features/graffiti/features/spray-can/components/presenters/CanGradients.tsx';
import { CanLabels } from '@/features/graffiti/features/spray-can/components/presenters/CanLabels.tsx';
import { CanShoulder } from '@/features/graffiti/features/spray-can/components/presenters/CanShoulder.tsx';
import {
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';

export function SprayCanArt() {
  return (
    <svg
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      width="100%"
      role="img"
      aria-label="Bombe de peinture 42"
    >
      <CanGradients />
      <CanActuator />
      <CanShoulder />
      <CanBodyArt />
      <CanLabels />
      <CanFinish />
    </svg>
  );
}
