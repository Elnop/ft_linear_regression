import { STICKER_PAPER } from '@/features/graffiti/features/stickers/configs/PaperConfig.ts';
import { PALETTE } from '@/shared/features/palette/PaletteConfig.ts';

export function CarBadge() {
  return (
    <>
      <circle cx="65" cy="65" r="65" fill={STICKER_PAPER} />
      <circle cx="65" cy="65" r="58" fill={PALETTE.acid} />
    </>
  );
}
