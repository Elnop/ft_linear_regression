import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import '@/features/dashboard/shared/features/panels/panels.css';
import '@/features/dashboard/features/regression-readout/regression-readout.css';

type PrecisionPanelProps = {
	r2: number | null;
	rmse: number | null;
	mae: number | null;
};

export function PrecisionPanel({ r2, rmse, mae }: PrecisionPanelProps) {
	const { t } = useTranslation('dashboard');
	return (
		<section className="dashboard-panel glass dashboard-hit" aria-label={t('readout.precision')}>
			<dl className="readout-metrics">
				<Metric label={t('readout.metric.r2')} value={formatNumber(r2, 3)} color="var(--magenta)" />
				<Metric label={t('readout.metric.rmse')} value={formatNumber(rmse)} />
				<Metric label={t('readout.metric.mae')} value={formatNumber(mae)} />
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
