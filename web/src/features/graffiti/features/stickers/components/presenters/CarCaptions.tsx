import { useTranslation } from 'react-i18next';
export function CarCaptions() {
	const { t } = useTranslation('graffiti');
	return (
		<>
			<text x="65" y="108" textAnchor="middle" fontFamily="var(--anton)" fontSize="19" fill="#111">
				{t('stickers.carRoute')}
			</text>
			<text
				x="65"
				y="38"
				textAnchor="middle"
				fontFamily="var(--monospace)"
				fontWeight="800"
				fontSize="10"
				fill="#111"
			>
				{t('stickers.carData')}
			</text>
		</>
	);
}
