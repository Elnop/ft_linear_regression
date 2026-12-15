import { useId } from 'react';
import { StickerClips } from '@/features/graffiti/features/stickers/components/presenters/StickerClips.tsx';
import { StickerFilters } from '@/features/graffiti/features/stickers/components/presenters/StickerFilters.tsx';
import { StickerLayers } from '@/features/graffiti/features/stickers/components/presenters/StickerLayers.tsx';
import type { PlacedSticker } from '@/features/graffiti/features/stickers/StickersTypes.ts';
import { stickerCuts } from '@/features/graffiti/features/stickers/lib/stickerCuts.ts';

type StickerProps = PlacedSticker;

export function Sticker({ art, damage, width, x, y, rotation }: StickerProps) {
  const id = useId();
  const { viewWidth, viewHeight } = art;
  const cuts = stickerCuts(art, damage);
  return (
    <svg
      viewBox={`0 0 ${viewWidth} ${viewHeight}`}
      width={width}
      height={(width * viewHeight) / viewWidth}
      style={{ left: x, top: y, transform: `rotate(${rotation}deg)` }}
    >
      <defs>
        <StickerFilters id={id} damage={damage} />
        <StickerClips id={id} art={art} damage={damage} cuts={cuts} />
      </defs>
      <StickerLayers id={id} name={art.name} cuts={cuts} />
    </svg>
  );
}
