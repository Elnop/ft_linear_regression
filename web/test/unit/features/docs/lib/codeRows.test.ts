import { expect, test } from 'vitest';
import { codeRows } from '@/features/docs/lib/codeRows.ts';

test('keys each cell by its line and column and turns a color name into a var()', () => {
	const [row] = codeRows([
		[
			{ text: 'let ', color: '--k' },
			{ text: 'a', hover: 'let a: 1' },
		],
	]);
	expect(row?.cells).toStrictEqual([
		{ key: '0:0', text: 'let ', style: { color: 'var(--k)' } },
		{ key: '0:4', text: 'a', hover: 'let a: 1' },
	]);
});
