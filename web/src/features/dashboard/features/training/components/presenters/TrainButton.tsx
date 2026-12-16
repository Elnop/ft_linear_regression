import { useTranslation } from 'react-i18next';
type TrainButtonProps = {
	disabled: boolean;
	onTrain: () => void;
};

export function TrainButton({ disabled, onTrain }: TrainButtonProps) {
	const { t } = useTranslation('dashboard');
	return (
		<button type="button" className="button-train" onClick={onTrain} disabled={disabled}>
			<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
				<path d="M7 4.5v15l12-7.5z" />
			</svg>
			<span>{t('training.tag')}</span>
			<span className="sr-only">{t('training.tagHint')}</span>
		</button>
	);
}
