import { CostChart } from '@/features/dashboard/features/regression-readout/components/presenters/CostChart.tsx';
import { costSparkline } from '@/features/dashboard/features/regression-readout/costSparkline.ts';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import type { CostPoint } from '@core/types/CoreTypes.ts';
import '@/features/dashboard/shared/features/panels/panels.css';
import '@/features/dashboard/features/regression-readout/regression-readout.css';

type CostPanelProps = {
  history: CostPoint[];
  diverged: boolean;
};

export function CostPanel({ history, diverged }: CostPanelProps) {
  const last = history[history.length - 1];
  const color = diverged ? 'var(--danger)' : 'var(--cyan)';
  const lastIteration = last?.iteration ?? 0;
  return (
    <figure className="dashboard-panel glass dashboard-hit">
      <div className="tape cost-tape" aria-hidden="true" />
      <figcaption className="cost-header">
        <span className="label">Coût J(θ) · log-log</span>
        <span className="cost-value" style={{ color }}>
          {last ? formatNumber(last.cost) : '—'}
        </span>
      </figcaption>
      <CostChart points={costSparkline(history)} color={color} iterations={lastIteration} />
      <div className="cost-footer">
        <span>0</span>
        <span>{formatNumber(lastIteration)} itérations</span>
      </div>
    </figure>
  );
}
