import { useTranslation } from 'react-i18next';
import type { FigurePoint } from '@/features/docs/DocsTypes.ts';

type DescentLabelsProps = {
	size: number | undefined;
	start: FigurePoint;
};

export function DescentLabels({ size, start }: DescentLabelsProps) {
	const { t } = useTranslation('docs');

	return (
		<g style={{ fontSize: size }}>
			<text x="384" y="226" className="figure-label" textAnchor="end">
				{t('figure.theta')}
			</text>
			<text x="28" y="22" className="figure-label">
				{t('figure.cost')}
			</text>
			<text x={start.x + 10} y={start.y + 4} className="figure-label">
				{t('figure.start')}
			</text>
			<text x="200" y="174" className="figure-label" textAnchor="middle">
				{t('figure.minimum')}
			</text>
		</g>
	);
}
