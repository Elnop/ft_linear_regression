import type { PlacedSticker } from '@/features/graffiti/features/stickers/StickersTypes.ts';
import {
  STICKER_SCALE,
  CLUSTERS,
} from '@/features/graffiti/features/stickers/configs/StickersLayoutConfig.ts';
import { placeCluster } from '@/features/graffiti/features/stickers/lib/placeCluster.ts';
import { placeTitleSticker } from '@/features/graffiti/features/stickers/lib/placeTitleSticker.ts';
import type { Scene } from '@/shared/features/scene/types/SceneTypes.ts';

export function placeStickers(scene: Scene): PlacedSticker[] {
  const scale = Math.min(
    1,
    Math.max(STICKER_SCALE.minimum, scene.width / STICKER_SCALE.referenceWidth),
  );
  const placed = CLUSTERS.flatMap((cluster) => placeCluster(cluster, scene, scale));
  const titleSticker = placeTitleSticker(scene, scale);
  return titleSticker ? [...placed, titleSticker] : placed;
}
