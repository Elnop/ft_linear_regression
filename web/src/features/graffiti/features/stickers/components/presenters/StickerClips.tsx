import { PeelClips } from '@/features/graffiti/features/stickers/components/presenters/PeelClips.tsx';
import { TearClips } from '@/features/graffiti/features/stickers/components/presenters/TearClips.tsx';
import type {
  Art,
  Damage,
  StickerCuts,
} from '@/features/graffiti/features/stickers/StickersTypes.ts';

type StickerClipsProps = { id: string; art: Art; damage: Damage; cuts: StickerCuts };

export function StickerClips({ id, art, damage, cuts: { peel, tearX } }: StickerClipsProps) {
  return (
    <>
      {peel && <PeelClips id={id} peel={peel} />}
      {tearX !== undefined && <TearClips id={id} art={art} damage={damage} tearX={tearX} />}
    </>
  );
}
