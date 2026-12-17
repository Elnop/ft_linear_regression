import { useTranslation } from 'react-i18next';
import { CostFooter } from '@/features/dashboard/features/regression-readout/components/presenters/CostFooter.tsx';
import { CostChart } from '@/features/dashboard/features/regression-readout/components/presenters/CostChart.tsx';
import { costSparkline } from '@/features/dashboard/features/regression-readout/costSparkline.ts';
import type { CostPoint } from '@/shared/features/regression/RegressionTypes.ts';
import '@/features/dashboard/shared/features/panels/panels.css';
import '@/features/dashboard/features/regression-readout/regression-readout.css';

type CostPanelProps = {
	history: CostPoint[];
	diverged: boolean;
	cost: string;
	iterations: number;
	iterationsText: string;
};

export function CostPanel({ history, diverged, cost, iterations, iterationsText }: CostPanelProps) {
	const { t } = useTranslation('dashboard');
	const color = diverged ? 'var(--danger)' : 'var(--cyan)';
	return (
		<figure className="dashboard-panel glass dashboard-hit">
			<div className="tape cost-tape" aria-hidden="true" />
			<figcaption className="cost-header">
				<span className="label">{t('readout.cost')}</span>
				<span className="cost-value" style={{ color }}>
					{cost}
				</span>
			</figcaption>
			<CostChart
				points={costSparkline(history)}
				color={color}
				iterations={iterations}
				iterationsText={iterationsText}
			/>
			<CostFooter iterations={iterations} iterationsText={iterationsText} />
		</figure>
	);
}
