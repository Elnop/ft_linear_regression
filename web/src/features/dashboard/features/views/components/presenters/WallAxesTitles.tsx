import { useTranslation } from 'react-i18next';

type WallAxesTitlesProps = {
	area: { x: number; y: number };
	bottom: number;
	rem: number;
	small: boolean;
	fontSize: number;
};

export function WallAxesTitles({ area, bottom, rem, small, fontSize }: WallAxesTitlesProps) {
	const { t } = useTranslation('dashboard');
	return (
		<>
			<text x={area.x + 0.75 * rem} y={bottom - 0.75 * rem} textAnchor="start" fontSize={fontSize}>
				{t('views.wallAxisKm')}
			</text>
			<text
				x={area.x - 0.75 * rem}
				y={area.y - (small ? 1 : 1.375) * rem}
				textAnchor="start"
				fontSize={fontSize}
			>
				{t('views.wallAxisPrice')}
			</text>
		</>
	);
}
