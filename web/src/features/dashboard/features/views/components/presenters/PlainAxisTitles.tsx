import { useTranslation } from 'react-i18next';

type PlainAxisTitlesProps = {
	area: { x: number; y: number };
	right: number;
	bottom: number;
	rem: number;
};

export function PlainAxisTitles({ area, right, bottom, rem }: PlainAxisTitlesProps) {
	const { t } = useTranslation('dashboard');
	return (
		<>
			<text x={right - 0.5 * rem} y={bottom - 0.625 * rem} textAnchor="end">
				{t('views.axisKm')}
			</text>
			<text x={area.x - 0.625 * rem} y={area.y - 0.875 * rem} textAnchor="start">
				{t('views.axisPrice')}
			</text>
		</>
	);
}
