import { WearBlob } from '@/features/graffiti/features/stickers/components/presenters/WearBlob.tsx';
import { WearHoles } from '@/features/graffiti/features/stickers/components/presenters/WearHoles.tsx';
import { WearPrint } from '@/features/graffiti/features/stickers/components/presenters/WearPrint.tsx';
import { WearResidue } from '@/features/graffiti/features/stickers/components/presenters/WearResidue.tsx';

type WearFilterProps = { id: string; seed: number; scrape: number };

export function WearFilter({ id, seed, scrape }: WearFilterProps) {
  return (
    <filter id={`${id}-wear`} x="0" y="0" width="100%" height="100%">
      <WearBlob seed={seed} scrape={scrape} />
      <WearPrint seed={seed} />
      <WearResidue seed={seed} />
      <WearHoles />
    </filter>
  );
}
