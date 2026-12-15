import { DescentPlate } from '@/features/graffiti/features/stickers/components/presenters/DescentPlate.tsx';
import { DescentPoints } from '@/features/graffiti/features/stickers/components/presenters/DescentPoints.tsx';

export function DescentArt() {
  return (
    <>
      <DescentPlate />
      <DescentPoints />
      <text
        x="80"
        y="104"
        textAnchor="middle"
        fontFamily="var(--marker)"
        fontSize="13"
        fill="#f4f1ea"
      >
        gradient descent
      </text>
    </>
  );
}
