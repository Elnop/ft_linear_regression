import { useTranslation } from 'react-i18next';
import { DescentPlate } from '@/features/graffiti/features/stickers/components/presenters/DescentPlate.tsx';
import { DescentPoints } from '@/features/graffiti/features/stickers/components/presenters/DescentPoints.tsx';

export function DescentArt() {
	const { t } = useTranslation('graffiti');
	return (
		<>
			<DescentPlate />
			<DescentPoints />
			<text
				x="80"
				y="104"
				textAnchor="middle"
				fontFamily="var(--marker)"
				fontSize="13"
				fill="#f4f1ea"
			>
				{t('stickers.descent')}
			</text>
		</>
	);
}
