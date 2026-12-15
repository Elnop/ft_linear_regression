import type {
  Cluster,
  PlacedSticker,
} from '@/features/graffiti/features/stickers/StickersTypes.ts';
import { STICKER_SCALE } from '@/features/graffiti/features/stickers/configs/StickersLayoutConfig.ts';
import type { Scene } from '@/shared/features/scene/types/SceneTypes.ts';

export function placeCluster(
  cluster: Cluster,
  { width, chart: { area } }: Scene,
  scale: number,
): PlacedSticker[] {
  const right = Math.max(...cluster.items.map((item) => (item.offsetX + item.width) * scale));
  const anchorX = Math.min(
    area.x + cluster.u * area.width,
    width - right - STICKER_SCALE.edgeMargin,
  );
  const anchorY = area.y + cluster.v * area.height;
  return cluster.items.map((item) => ({
    art: item.art,
    damage: item.damage,
    width: item.width * scale,
    x: anchorX + item.offsetX * scale,
    y: anchorY + item.offsetY * scale,
    rotation: item.rotation,
  }));
}
