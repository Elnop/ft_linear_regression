import type { CostPoint } from '@core/types/CoreTypes.ts';
import { COST_CHART } from '@/features/dashboard/features/regression-readout/CostChartConfig.ts';

type LogPoint = { logIteration: number; logCost: number };

function logPoints(history: CostPoint[]): LogPoint[] {
  return history
    .filter((point) => Number.isFinite(point.cost) && point.cost > 0)
    .map((point) => ({
      logIteration: Math.log1p(point.iteration),
      logCost: Math.log10(point.cost),
    }));
}

function costSpan(points: LogPoint[]) {
  const logCosts = points.map((point) => point.logCost);
  const lowest = Math.min(...logCosts);
  return { lowest, span: Math.max(...logCosts) - lowest || 1 };
}

function pointX(logIteration: number, lastLogIteration: number): number {
  if (lastLogIteration === 0) return COST_CHART.width / 2;
  return (logIteration / lastLogIteration) * COST_CHART.width;
}

function pointY(logCost: number, lowest: number, span: number): number {
  return (
    COST_CHART.padding +
    (1 - (logCost - lowest) / span) * (COST_CHART.height - 2 * COST_CHART.padding)
  );
}

export function costSparkline(history: CostPoint[]): string {
  const points = logPoints(history);
  const last = points.at(-1);
  if (!last) return '';
  const { lowest, span } = costSpan(points);
  return points
    .map(({ logIteration, logCost }) => {
      const x = pointX(logIteration, last.logIteration);
      return `${x.toFixed(1)},${pointY(logCost, lowest, span).toFixed(1)}`;
    })
    .join(' ');
}
