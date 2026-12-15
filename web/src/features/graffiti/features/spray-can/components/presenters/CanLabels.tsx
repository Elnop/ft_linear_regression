import { CanFormulaLabel } from '@/features/graffiti/features/spray-can/components/presenters/CanFormulaLabel.tsx';
import { CanNameLabel } from '@/features/graffiti/features/spray-can/components/presenters/CanNameLabel.tsx';
import { CanVolumeLabel } from '@/features/graffiti/features/spray-can/components/presenters/CanVolumeLabel.tsx';

export function CanLabels() {
  return (
    <>
      <CanNameLabel />
      <CanFormulaLabel />
      <CanVolumeLabel />
    </>
  );
}
