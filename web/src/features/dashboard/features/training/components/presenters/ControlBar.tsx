import { useTranslation } from 'react-i18next';
import { LearningRateSlider } from '@/features/dashboard/features/training/components/presenters/LearningRateSlider.tsx';
import { TrainingButtons } from '@/features/dashboard/features/training/components/presenters/TrainingButtons.tsx';
import { TrainingHint } from '@/features/dashboard/features/training/components/presenters/TrainingHint.tsx';
import '@/features/dashboard/features/training/training.css';

type ControlBarProps = {
	disabled: boolean;
	training: { active: boolean; onTrain: () => void; onReset: () => void };
	learningRate: { value: number; onChange: (learningRate: number) => void; warn: boolean };
};

export function ControlBar({ disabled, training, learningRate }: ControlBarProps) {
	const { t } = useTranslation('dashboard');
	return (
		<div
			className="dashboard-bar glass dashboard-hit"
			role="group"
			aria-label={t('training.group')}
		>
			<TrainingButtons
				disabled={disabled}
				active={training.active}
				onTrain={training.onTrain}
				onReset={training.onReset}
			/>

			<LearningRateSlider
				disabled={disabled}
				value={learningRate.value}
				onChange={learningRate.onChange}
			/>

			<TrainingHint warn={learningRate.warn} />
		</div>
	);
}
