import { PALETTE } from '@/shared/features/palette/PaletteConfig.ts';

export function CarBodywork() {
  return (
    <>
      <path
        d="M22 72 L31 56 Q36 48 46 48 L80 48 Q89 48 96 57 L107 60 Q113 62 113 69 L113 78 L22 78 Z"
        fill="#111"
      />
      <path
        d="M40 58 L45 52 L62 52 L62 58 Z M66 52 L80 52 Q85 52 89 58 L66 58 Z"
        fill={PALETTE.acid}
      />
      <circle cx="42" cy="78" r="9" fill="#111" stroke={PALETTE.acid} strokeWidth="3" />
      <circle cx="93" cy="78" r="9" fill="#111" stroke={PALETTE.acid} strokeWidth="3" />
    </>
  );
}
