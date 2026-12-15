import type {
  Art,
  Damage,
  StickerCuts,
} from '@/features/graffiti/features/stickers/StickersTypes.ts';
import { peelGeometry } from '@/features/graffiti/features/stickers/lib/damage.ts';

export function stickerCuts({ viewWidth, viewHeight }: Art, damage: Damage): StickerCuts {
  return {
    peel: damage.peel && peelGeometry(viewWidth, viewHeight, damage.peel),
    tearX: damage.tear !== undefined ? damage.tear * viewWidth : undefined,
  };
}
