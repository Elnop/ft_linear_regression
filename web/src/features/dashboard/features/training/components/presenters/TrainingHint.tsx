import { useTranslation } from 'react-i18next';

type TrainingHintProps = { warn: boolean };

export function TrainingHint({ warn }: TrainingHintProps) {
	const { t } = useTranslation('dashboard');
	return (
		<span
			className="training-hint"
			role="status"
			style={{ visibility: warn ? 'visible' : 'hidden' }}
		>
			{warn ? t('training.warn') : ''}
		</span>
	);
}
