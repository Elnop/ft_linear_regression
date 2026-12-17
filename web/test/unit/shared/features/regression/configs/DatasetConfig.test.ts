import { expect, test } from 'vitest';
import { parseDataset } from '@core/dataset/parseDataset.ts';
import { DATA } from '@/shared/features/regression/configs/DatasetConfig.ts';

test('two identical rows get two distinct line identifiers', () => {
	const samples = parseDataset('km,price\n1000,5000\n1000,5000\n');
	expect(samples.map((sample) => sample.line)).toStrictEqual([2, 3]);
});

test('every row of data.csv has its own line identifier', () => {
	expect(new Set(DATA.map((sample) => sample.line)).size).toBe(DATA.length);
});
