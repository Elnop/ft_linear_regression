import { useTranslation } from 'react-i18next';
import { MONOSPACE_FONT } from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';

export function CanFormulaLabel() {
	const { t } = useTranslation('graffiti');
	return (
		<text
			x="70"
			y="238"
			textAnchor="middle"
			fontFamily={MONOSPACE_FONT}
			fontSize="4.4"
			letterSpacing="1.6"
			fill="rgba(245,245,247,.5)"
		>
			{t('sprayCan.formula')}
		</text>
	);
}
