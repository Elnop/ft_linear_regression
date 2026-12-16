import { useTranslation } from 'react-i18next';

type PriceStickerFaceProps = {
	price: string | null;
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
				<span>{price}</span>
			</div>
		</>
	);
}
