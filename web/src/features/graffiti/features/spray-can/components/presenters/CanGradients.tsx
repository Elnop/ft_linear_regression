import { CanCylinderGradient } from '@/features/graffiti/features/spray-can/components/presenters/CanCylinderGradient.tsx';
import { CanMetalGradient } from '@/features/graffiti/features/spray-can/components/presenters/CanMetalGradient.tsx';

export function CanGradients() {
  return (
    <defs>
      <CanMetalGradient />
      <CanCylinderGradient />
      <linearGradient id="can-top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.18" />
        <stop offset="0.25" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </defs>
  );
}
