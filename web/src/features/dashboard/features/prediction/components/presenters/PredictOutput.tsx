import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

type PredictOutputProps = {
  id: string;
  price: number | null;
};

export function PredictOutput({ id, price }: PredictOutputProps) {
  return (
    <div className="predict-output">
      <span className="predict-formula">θ0 + θ1 × km</span>
      <output htmlFor={id} className="predict-price" aria-live="polite">
        {price === null ? '—' : `${formatNumber(price)} €`}
      </output>
    </div>
  );
}
