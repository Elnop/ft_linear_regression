import { useTranslation } from 'react-i18next';
export function PiscineSubtitle() {
	const { t } = useTranslation('graffiti');
	return (
		<text x="95" y="66" textAnchor="middle" fontFamily="var(--marker)" fontSize="15" fill="#f4f1ea">
			{t('stickers.piscineSubtitle')}
		</text>
	);
}
