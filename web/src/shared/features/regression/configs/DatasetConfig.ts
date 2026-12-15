import raw from '@dataset?raw';
import { parseDataset } from '@core/parseDataset.ts';
import type { DatasetSample } from '@core/types/CoreTypes.ts';

export const DATA: DatasetSample[] = parseDataset(raw);
