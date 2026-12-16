import { useTranslation } from 'react-i18next';
type PredictFieldProps = {
	id: string;
	value: string;
	onChange: (value: string) => void;
	invalid: boolean;
};

export function PredictField({ id, value, onChange, invalid }: PredictFieldProps) {
	const { t } = useTranslation('dashboard');
	return (
		<div className="km-field" data-invalid={invalid}>
			<input
				id={id}
				type="text"
				inputMode="decimal"
				autoComplete="off"
				spellCheck={false}
				value={value}
				onChange={(event) => onChange(event.target.value)}
				aria-invalid={invalid}
				aria-describedby={invalid ? `${id}-error` : undefined}
			/>
			<span aria-hidden="true" className="km-unit">
				{t('prediction.unit')}
			</span>
		</div>
	);
}
