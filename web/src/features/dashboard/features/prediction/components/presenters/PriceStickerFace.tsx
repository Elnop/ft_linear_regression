import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

type PriceStickerFaceProps = {
	price: number | null;
};

export function PriceStickerFace({ price }: PriceStickerFaceProps) {
	const { t } = useTranslation('dashboard');
	return (
		<>
			<div className="price-sticker-top">
				<b>HELLO</b>
				<span>{t('prediction.stickerCaption')}</span>
			</div>
			<div className="price-sticker-price">
				<span>{formatNumber(price)}</span>
			</div>
		</>
	);
}
