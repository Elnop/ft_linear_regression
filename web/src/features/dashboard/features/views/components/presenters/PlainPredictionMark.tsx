import { predictionLabel } from '@/features/dashboard/features/views/lib/predictionLabel.ts';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import type { PlainPrediction } from '@/features/dashboard/features/views/types/PlainChartTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

const BOLD_DIGIT_MAX_ADVANCE_EM = 0.6;

type PlainPredictionMarkProps = {
  prediction: PlainPrediction;
  area: Rectangle;
  bottom: number;
  fontSize: number;
};

export function PlainPredictionMark({
  prediction,
  area,
  bottom,
  fontSize,
}: PlainPredictionMarkProps) {
  const { at } = prediction;
  const text = `${formatNumber(prediction.km)} km → ${formatNumber(prediction.price)} €`;
  const label = predictionLabel(
    at,
    area,
    fontSize,
    text.length * fontSize * BOLD_DIGIT_MAX_ADVANCE_EM,
  );
  return (
    <g className="plain-prediction">
      <line x1={at.x} y1={at.y} x2={at.x} y2={bottom} />
      <circle cx={at.x} cy={at.y} r={6} />
      <text x={label.x} y={label.y} textAnchor={label.anchor}>
        {text}
      </text>
    </g>
  );
}
