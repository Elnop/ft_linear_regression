import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';
import { STICKER_PLACEMENT } from '@/features/dashboard/features/prediction/PredictionConfig.ts';

type Axis = { position: number; extent: number; rem: number };

function horizontalPlacement({ position, extent, rem }: Axis) {
  const stickerWidth = STICKER_PLACEMENT.widthRem * rem;
  const offset = STICKER_PLACEMENT.offsetXRem * rem;
  const margin = STICKER_PLACEMENT.marginRem * rem;
  const flip = position + offset + stickerWidth > extent - margin;
  const start = flip ? position - offset - stickerWidth : position + offset;
  return { flip, left: Math.max(margin, Math.min(extent - stickerWidth - margin, start)) };
}

function verticalPlacement({ position, extent, rem }: Axis) {
  const stickerHeight = STICKER_PLACEMENT.heightRem * rem;
  const margin = STICKER_PLACEMENT.marginRem * rem;
  const start = position - stickerHeight - STICKER_PLACEMENT.offsetYRem * rem;
  return Math.max(margin, Math.min(extent - stickerHeight - margin, start));
}

export function stickerPlacement(at: Vec2, size: { width: number; height: number }, rem: number) {
  const { flip, left } = horizontalPlacement({ position: at.x, extent: size.width, rem });
  const top = verticalPlacement({ position: at.y, extent: size.height, rem });
  return { flip, left, top };
}
