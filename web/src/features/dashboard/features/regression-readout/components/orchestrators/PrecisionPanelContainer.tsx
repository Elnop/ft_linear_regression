import { useTranslation } from 'react-i18next';
import { PrecisionPanel } from '@/features/dashboard/features/regression-readout/components/presenters/PrecisionPanel.tsx';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

export function PrecisionPanelContainer() {
	const { i18n } = useTranslation('dashboard');
	const metrics = useRegression((state) => state.metrics);
	return (
		<PrecisionPanel
			r2={formatNumber(metrics?.r2, i18n.language, 3)}
			rmse={formatNumber(metrics?.rmse, i18n.language)}
			mae={formatNumber(metrics?.mae, i18n.language)}
		/>
	);
}
