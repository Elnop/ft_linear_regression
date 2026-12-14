import '@/features/docs/styles/code.css';
import '@/features/docs/styles/figure.css';
import { DescentLabels } from '@/features/docs/components/presenters/DescentLabels.tsx';
import { DescentTrail } from '@/features/docs/components/presenters/DescentTrail.tsx';
import { useRenderedWidth } from '@/features/docs/hooks/useRenderedWidth.ts';
import { descentGeometry } from '@/features/docs/lib/descentGeometry.ts';
import { figureLabelSize } from '@/features/docs/lib/figureLabelSize.ts';

const GEOMETRY = descentGeometry();

const ARIA_LABEL = [
  'Courbe du coût J en forme de bol,',
  'avec des pas successifs qui descendent vers le minimum',
].join(' ');

export function DescentFigure() {
  const { ref, width } = useRenderedWidth<SVGSVGElement>();

  return (
    <figure className="documentation-code documentation-figure">
      <svg ref={ref} viewBox="0 0 400 230" role="img" aria-label={ARIA_LABEL}>
        <line x1="20" y1="210" x2="390" y2="210" className="figure-axis" />
        <line x1="20" y1="10" x2="20" y2="210" className="figure-axis" />
        <DescentLabels size={figureLabelSize(width)} start={GEOMETRY.start} />
        <path d={GEOMETRY.path} className="figure-curve" />
        <DescentTrail geometry={GEOMETRY} />
        <line x1="200" y1="182" x2="200" y2="210" className="figure-minimum" />
      </svg>
      <figcaption>
        Chaque pas suit la pente. Les pas raccourcissent à mesure que la pente s'aplatit.
      </figcaption>
    </figure>
  );
}
