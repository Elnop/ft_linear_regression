import type { PlainPrediction } from '@/features/dashboard/features/views/types/PlainChartTypes.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

type Prediction = { mileage: number | null; price: number | null; at: Vec2 | null };

export function plainPrediction({ mileage, price, at }: Prediction): PlainPrediction | null {
  return at && mileage !== null && price !== null ? { km: mileage, price, at } : null;
}
