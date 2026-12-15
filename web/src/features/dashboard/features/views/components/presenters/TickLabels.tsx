import type { Label } from '@/features/dashboard/features/views/types/AxisLayoutTypes.ts';

type TickLabelsProps = {
  kmLabels: Label[];
  priceLabels: Label[];
};

export function TickLabels({ kmLabels, priceLabels }: TickLabelsProps) {
  return (
    <>
      {kmLabels.map(({ key, text, x, y }) => (
        <text key={key} x={x} y={y} textAnchor="middle">
          {text}
        </text>
      ))}
      {priceLabels.map(({ key, text, x, y }) => (
        <text key={key} x={x} y={y} textAnchor="end">
          {text}
        </text>
      ))}
    </>
  );
}
