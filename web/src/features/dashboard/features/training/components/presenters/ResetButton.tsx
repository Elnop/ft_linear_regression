import { useTranslation } from 'react-i18next';
import { ResetIcon } from '@/features/dashboard/features/training/components/presenters/ResetIcon.tsx';

type ResetButtonProps = {
	disabled: boolean;
	onReset: () => void;
};

export function ResetButton({ disabled, onReset }: ResetButtonProps) {
	const { t } = useTranslation('dashboard');
	return (
		<button
			type="button"
			className="button-icon"
			onClick={onReset}
			disabled={disabled}
			aria-label={t('training.reset')}
		>
			<ResetIcon />
		</button>
	);
}
