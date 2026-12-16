import { useTranslation } from 'react-i18next';
import {
	MONOSPACE_FONT,
	PAINT_FILL,
} from '@/features/graffiti/features/spray-can/configs/ShapeConfig.ts';

export function CanVolumeLabel() {
	const { t } = useTranslation('graffiti');
	return (
		<>
			<rect x="20" y="284" width="100" height="2.5" style={PAINT_FILL} />
			<text
				x="70"
				y="298"
				textAnchor="middle"
				fontFamily={MONOSPACE_FONT}
				fontSize="4"
				letterSpacing="1.4"
				fill="rgba(245,245,247,.42)"
			>
				{t('sprayCan.volume')}
			</text>
		</>
	);
}
