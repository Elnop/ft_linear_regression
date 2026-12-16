import { useTranslation } from 'react-i18next';
import '@/features/docs/styles/code.css';
import '@/features/docs/styles/figure.css';
import { DescentLabels } from '@/features/docs/components/presenters/DescentLabels.tsx';
import { DescentTrail } from '@/features/docs/components/presenters/DescentTrail.tsx';
import { useRenderedWidth } from '@/features/docs/hooks/useRenderedWidth.ts';
import { descentGeometry } from '@/features/docs/lib/descentGeometry.ts';
import { figureLabelSize } from '@/features/docs/lib/figureLabelSize.ts';

const GEOMETRY = descentGeometry();

export function DescentFigure() {
	const { t } = useTranslation('docs');
	const { ref, width } = useRenderedWidth<SVGSVGElement>();

	return (
		<figure className="documentation-code documentation-figure">
			<svg ref={ref} viewBox="0 0 400 230" role="img" aria-label={t('figure.ariaLabel')}>
				<line x1="20" y1="210" x2="390" y2="210" className="figure-axis" />
				<line x1="20" y1="10" x2="20" y2="210" className="figure-axis" />
				<DescentLabels size={figureLabelSize(width)} start={GEOMETRY.start} />
				<path d={GEOMETRY.path} className="figure-curve" />
				<DescentTrail geometry={GEOMETRY} />
				<line x1="200" y1="182" x2="200" y2="210" className="figure-minimum" />
			</svg>
			<figcaption>{t('figure.caption')}</figcaption>
		</figure>
	);
}
