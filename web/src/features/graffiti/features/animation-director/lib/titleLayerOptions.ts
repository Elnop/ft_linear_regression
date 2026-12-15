import { PALETTE } from '@/shared/features/palette/PaletteConfig.ts';
import type { LayerOptions } from '@/features/graffiti/shared/features/paint-engine/types/LayerTypes.ts';
import type { TitleLayout } from '@/shared/features/scene/types/TitleTypes.ts';

export function titleLayerOptions({ rectangle, em }: TitleLayout): LayerOptions {
  return {
    color: PALETTE.magenta,
    bounds: {
      x: rectangle.x - em,
      y: Math.max(0, rectangle.y - em),
      width: rectangle.width + 2 * em,
      height: rectangle.height + 5 * em,
    },
    anchor: { region: 'title', from: rectangle },
  };
}
