import type { DatasetSample } from '@core/types/CoreTypes.ts';
import type { Vec2 } from '@/shared/features/scene/types/GeometryTypes.ts';

export type PlainPrediction = {
	km: number;
	price: number;
	kmText: string;
	priceText: string;
	at: Vec2;
};

export type PlainChartData = {
	samples: DatasetSample[];
	line: [Vec2, Vec2] | null;
	prediction: PlainPrediction | null;
};
