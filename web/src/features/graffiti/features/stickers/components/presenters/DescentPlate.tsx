import { STICKER_PAPER } from '@/features/graffiti/features/stickers/configs/PaperConfig.ts';
import { PALETTE } from '@/shared/features/palette/PaletteConfig.ts';

export function DescentPlate() {
  return (
    <>
      <rect width="160" height="120" rx="12" fill={STICKER_PAPER} />
      <rect x="6" y="6" width="148" height="108" rx="7" fill="#111" />
      <path
        d="M22 22 Q80 150 138 22"
        fill="none"
        stroke={PALETTE.magenta}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </>
  );
}
