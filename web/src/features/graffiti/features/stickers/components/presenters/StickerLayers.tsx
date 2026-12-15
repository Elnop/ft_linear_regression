import { PeeledBack } from '@/features/graffiti/features/stickers/components/presenters/PeeledBack.tsx';
import { StickerBody } from '@/features/graffiti/features/stickers/components/presenters/StickerBody.tsx';
import type { ArtName, StickerCuts } from '@/features/graffiti/features/stickers/StickersTypes.ts';

type StickerLayersProps = { id: string; name: ArtName; cuts: StickerCuts };

export function StickerLayers({ id, name, cuts: { peel, tearX } }: StickerLayersProps) {
  return (
    <>
      {tearX !== undefined && (
        <g clipPath={`url(#${id}-strip)`}>
          <g filter={`url(#${id}-residue)`}>
            <StickerBody name={name} />
          </g>
        </g>
      )}
      <g clipPath={peel || tearX !== undefined ? `url(#${id}-keep)` : undefined}>
        <g filter={`url(#${id}-wear)`}>
          <StickerBody name={name} />
        </g>
      </g>
      {peel && <PeeledBack id={id} name={name} matrix={peel.matrix} />}
    </>
  );
}
