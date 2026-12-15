import type { PlacedSticker } from '@/features/graffiti/features/stickers/StickersTypes.ts';
import { TITLE_STICKER } from '@/features/graffiti/features/stickers/configs/StickersLayoutConfig.ts';
import type { Scene } from '@/shared/features/scene/types/SceneTypes.ts';

export function placeTitleSticker(
  { width, wide, chart: { area }, title }: Scene,
  scale: number,
): PlacedSticker | null {
  const titleRight = title.rectangle.x + title.rectangle.width;
  if (!wide || titleRight + TITLE_STICKER.roomAfterTitle >= width - TITLE_STICKER.reservedRight) {
    return null;
  }
  return {
    art: TITLE_STICKER.art,
    damage: TITLE_STICKER.damage,
    width: TITLE_STICKER.width * scale,
    x: titleRight + TITLE_STICKER.gapAfterTitle,
    y: Math.max(TITLE_STICKER.minimumY, area.y * TITLE_STICKER.chartTopRatio),
    rotation: TITLE_STICKER.rotation,
  };
}
