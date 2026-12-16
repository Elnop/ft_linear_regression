import { useTranslation } from 'react-i18next';
type PredictErrorsProps = {
	id: string;
	invalid: boolean;
	outOfRange: boolean;
};

export function PredictErrors({ id, invalid, outOfRange }: PredictErrorsProps) {
	const { t } = useTranslation('dashboard');
	return (
		<>
			{invalid && (
				<span id={`${id}-error`} className="predict-error" role="alert">
					{t('prediction.errorInvalid')}
				</span>
			)}
			{outOfRange && (
				<span className="predict-error" role="status">
					{t('prediction.errorOutOfRange')}
				</span>
			)}
		</>
	);
}
