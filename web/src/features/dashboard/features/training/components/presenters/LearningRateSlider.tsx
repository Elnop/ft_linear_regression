import { useTranslation } from 'react-i18next';
import { useId } from 'react';

type LearningRateSliderProps = {
	disabled: boolean;
	learningRate: { value: number; valueText: string; onChange: (learningRate: number) => void };
};

export function LearningRateSlider({ disabled, learningRate }: LearningRateSliderProps) {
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
					value={learningRate.value}
					disabled={disabled}
					onChange={(event) => learningRate.onChange(Number(event.target.value))}
				/>
				<output htmlFor={id}>{learningRate.valueText}</output>
			</div>
		</div>
	);
}
