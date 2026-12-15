import { STICKER_PAPER } from '@/features/graffiti/features/stickers/configs/PaperConfig.ts';

export function PiscineBadge() {
  return (
    <>
      <rect width="190" height="96" rx="14" fill={STICKER_PAPER} />
      <rect x="6" y="6" width="178" height="84" rx="9" fill="#00babc" />
      <path
        d="M15 76 q10 -7 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"
        fill="none"
        stroke="#0b5f60"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  );
}
