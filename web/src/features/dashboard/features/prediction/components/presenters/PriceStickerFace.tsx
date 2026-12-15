import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

type PriceStickerFaceProps = {
  price: number | null;
};

export function PriceStickerFace({ price }: PriceStickerFaceProps) {
  return (
    <>
      <div className="price-sticker-top">
        <b>HELLO</b>
        <span>MON PRIX EST</span>
      </div>
      <div className="price-sticker-price">
        <span>{formatNumber(price)}</span>
      </div>
    </>
  );
}
