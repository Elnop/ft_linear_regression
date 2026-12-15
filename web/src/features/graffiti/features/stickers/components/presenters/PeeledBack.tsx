import { StickerBody } from '@/features/graffiti/features/stickers/components/presenters/StickerBody.tsx';
import type { ArtName } from '@/features/graffiti/features/stickers/StickersTypes.ts';

type PeeledBackProps = { id: string; name: ArtName; matrix: string };

export function PeeledBack({ id, name, matrix }: PeeledBackProps) {
  return (
    <g transform={matrix}>
      <g clipPath={`url(#${id}-cut)`}>
        <g filter={`url(#${id}-back)`}>
          <StickerBody name={name} />
        </g>
      </g>
    </g>
  );
}
