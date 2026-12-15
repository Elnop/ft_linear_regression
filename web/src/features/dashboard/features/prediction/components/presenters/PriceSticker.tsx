import { motion } from 'motion/react';
import { PriceStickerFace } from '@/features/dashboard/features/prediction/components/presenters/PriceStickerFace.tsx';
import { STICKER_PLACEMENT } from '@/features/dashboard/features/prediction/PredictionConfig.ts';
import { stickerPlacement } from '@/features/dashboard/features/prediction/lib/stickerPlacement.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

type PriceStickerProps = {
  at: Vec2;
  price: number | null;
  size: { width: number; height: number };
  rem: number;
};

export function PriceSticker({ at, price, size, rem }: PriceStickerProps) {
  const { flip, left, top } = stickerPlacement(at, size, rem);
  return (
    <motion.div
      className="price-sticker"
      initial={{ opacity: 0, scale: 0.8, rotate: flip ? 8 : -12 }}
      animate={{ opacity: 1, scale: 1, rotate: flip ? 4 : -5, left, top }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{
        left,
        top,
        width: `${STICKER_PLACEMENT.widthRem}rem`,
        transformOrigin: 'top left',
      }}
    >
      <PriceStickerFace price={price} />
    </motion.div>
  );
}
