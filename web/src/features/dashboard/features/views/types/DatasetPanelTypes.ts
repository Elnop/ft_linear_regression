import type { DatasetSample } from '@core/types/CoreTypes.ts';

export type DatasetRow = DatasetSample & { estimate: number | null };
