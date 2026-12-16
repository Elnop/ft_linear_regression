import { useTranslation } from 'react-i18next';
export function PiscineTitle() {
	const { t } = useTranslation('graffiti');
	return (
		<text
			x="95"
			y="46"
			textAnchor="middle"
			fontFamily="var(--anton)"
			fontSize="36"
			fill="#0d0c10"
			letterSpacing="1"
		>
			{t('stickers.piscineTitle')}
		</text>
	);
}
