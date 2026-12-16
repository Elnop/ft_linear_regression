import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

type CostFooterProps = {
	iteration: number;
};

export function CostFooter({ iteration }: CostFooterProps) {
	const { t } = useTranslation('dashboard');
	return (
		<div className="cost-footer">
			<span>0</span>
			<span>
				{t('readout.iterations', { count: iteration, iterations: formatNumber(iteration) })}
			</span>
		</div>
	);
}
