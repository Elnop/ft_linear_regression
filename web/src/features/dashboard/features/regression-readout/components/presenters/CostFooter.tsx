import { useTranslation } from 'react-i18next';

type CostFooterProps = {
	iterations: number;
	iterationsText: string;
};

export function CostFooter({ iterations, iterationsText }: CostFooterProps) {
	const { t } = useTranslation('dashboard');
	return (
		<div className="cost-footer">
			<span>0</span>
			<span>{t('readout.iterations', { count: iterations, iterations: iterationsText })}</span>
		</div>
	);
}
