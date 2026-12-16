import { useTranslation } from 'react-i18next';
import { MONOSPACE_FONT } from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';

export function CanNameLabel() {
	const { t } = useTranslation('graffiti');
	return (
		<text
			x="70"
			y="226"
			textAnchor="middle"
			fontFamily={MONOSPACE_FONT}
			fontWeight="700"
			fontSize="6.3"
			letterSpacing=".35"
			fill="#f5f5f7"
		>
			{t('sprayCan.name')}
		</text>
	);
}
