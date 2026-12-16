import { useTranslation } from 'react-i18next';
import { CostCurve } from '@/features/dashboard/features/regression-readout/components/presenters/CostCurve.tsx';
import { COST_CHART } from '@/features/dashboard/features/regression-readout/CostChartConfig.ts';

type CostChartProps = {
	points: string;
	color: string;
	iterations: number;
	iterationsText: string;
};

export function CostChart({ points, color, iterations, iterationsText }: CostChartProps) {
	const { t } = useTranslation('dashboard');
	return (
		<svg
			viewBox={`0 0 ${COST_CHART.width} ${COST_CHART.height}`}
			role="img"
			aria-label={t('readout.chartLabel', { count: iterations, iterations: iterationsText })}
			className="cost-chart"
		>
			<line
				className="cost-baseline"
				x1="0"
				y1={COST_CHART.height}
				x2={COST_CHART.width}
				y2={COST_CHART.height}
				strokeWidth="1"
				strokeDasharray="3 5"
			/>
			{points && <CostCurve points={points} color={color} />}
		</svg>
	);
}
