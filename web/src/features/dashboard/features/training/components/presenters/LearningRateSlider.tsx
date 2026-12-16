import { useTranslation } from 'react-i18next';
import { useId } from 'react';
import { formatLearningRate } from '@/features/dashboard/features/training/lib/formatLearningRate.ts';

type LearningRateSliderProps = {
	disabled: boolean;
	value: number;
	onChange: (learningRate: number) => void;
};

export function LearningRateSlider({ disabled, value, onChange }: LearningRateSliderProps) {
	const { t } = useTranslation('dashboard');
	const id = useId();
	return (
		<div className="learning-rate">
			<label htmlFor={id} className="label">
				{t('training.learningRate')}
			</label>
			<div className="learning-rate-slider">
				<input
					id={id}
					type="range"
					min={0.01}
					max={3}
					step={0.01}
					value={value}
					disabled={disabled}
					onChange={(event) => onChange(Number(event.target.value))}
				/>
				<output htmlFor={id}>{formatLearningRate(value)}</output>
			</div>
		</div>
	);
}
