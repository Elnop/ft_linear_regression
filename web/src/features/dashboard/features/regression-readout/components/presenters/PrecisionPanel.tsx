import { useTranslation } from 'react-i18next';
import '@/features/dashboard/shared/features/panels/panels.css';
import '@/features/dashboard/features/regression-readout/regression-readout.css';

type PrecisionPanelProps = {
	r2: string;
	rmse: string;
};

export function PrecisionPanel({ r2, rmse }: PrecisionPanelProps) {
	const { t } = useTranslation('dashboard');
	return (
		<section className="dashboard-panel glass dashboard-hit" aria-label={t('readout.precision')}>
			<dl className="readout-metrics">
				<Metric label={t('readout.metric.r2')} value={r2} color="var(--magenta)" />
				<Metric label={t('readout.metric.rmse')} value={rmse} />
			</dl>
		</section>
	);
}

type MetricProps = { label: string; value: string; color?: string };

function Metric({ label, value, color }: MetricProps) {
	return (
		<div className="readout-metric">
			<dt className="label">{label}</dt>
			<dd className={value.length > 5 ? 'readout-metric-long' : undefined} style={{ color }}>
				{value}
			</dd>
		</div>
	);
}
