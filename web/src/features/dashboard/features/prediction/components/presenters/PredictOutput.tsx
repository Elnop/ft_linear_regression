import { useTranslation } from 'react-i18next';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

type PredictOutputProps = {
	id: string;
	price: number | null;
};

export function PredictOutput({ id, price }: PredictOutputProps) {
	const { t } = useTranslation('dashboard');
	return (
		<div className="predict-output">
			<span className="predict-formula">{t('prediction.formula')}</span>
			<output htmlFor={id} className="predict-price" aria-live="polite">
				{price === null ? '—' : t('prediction.price', { price: formatNumber(price) })}
			</output>
		</div>
	);
}
