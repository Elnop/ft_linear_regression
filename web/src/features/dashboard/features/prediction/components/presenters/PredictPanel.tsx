import { useId } from 'react';
import { PredictErrors } from '@/features/dashboard/features/prediction/components/presenters/PredictErrors.tsx';
import { PredictField } from '@/features/dashboard/features/prediction/components/presenters/PredictField.tsx';
import { PredictOutput } from '@/features/dashboard/features/prediction/components/presenters/PredictOutput.tsx';
import '@/features/dashboard/shared/features/panels/panels.css';
import '@/features/dashboard/features/prediction/styles/prediction.css';

type PredictPanelProps = {
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
  outOfRange: boolean;
  price: number | null;
};

export function PredictPanel({ value, onChange, invalid, outOfRange, price }: PredictPanelProps) {
  const id = useId();
  return (
    <div className="dashboard-panel glass dashboard-hit">
      <div className="tape predict-tape" aria-hidden="true" />
      <label htmlFor={id} className="label">
        Prédire · kilométrage
      </label>
      <PredictField id={id} value={value} onChange={onChange} invalid={invalid} />
      <PredictOutput id={id} price={price} />
      <PredictErrors id={id} invalid={invalid} outOfRange={outOfRange} />
    </div>
  );
}
