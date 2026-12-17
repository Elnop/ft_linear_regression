import { describe, expect, it } from 'vitest';
import type { AnnotatedLine } from '@/features/docs/DocsTypes.ts';
import { splitBlocks } from '@/features/docs/lib/splitBlocks.ts';

function fakeLines(count: number): AnnotatedLine[] {
	return Array.from({ length: count }, (_, i) => [{ text: `line ${i}` }]);
}

describe('splitBlocks', () => {
	it('splits the lines following the counts', () => {
		const lines = fakeLines(5);
		const blocks = splitBlocks(lines, [2, 1, 2]);
		expect(blocks.map((block) => block.length)).toStrictEqual([2, 1, 2]);
		expect(blocks.flat()).toStrictEqual(lines);
	});

	it('keeps empty lines and the final empty line in their block', () => {
		const lines: AnnotatedLine[] = [[{ text: 'a' }], [], [{ text: 'b' }], []];
		const blocks = splitBlocks(lines, [2, 2]);
		expect(blocks[0]).toStrictEqual([[{ text: 'a' }], []]);
		expect(blocks[1]).toStrictEqual([[{ text: 'b' }], []]);
	});

	it('rejects counts whose sum is smaller than the number of lines', () => {
		expect(() => splitBlocks(fakeLines(5), [2, 2])).toThrow(
			'counts cover 4 lines but the file has 5',
		);
	});

	it('rejects counts whose sum is larger than the number of lines', () => {
		expect(() => splitBlocks(fakeLines(5), [3, 3])).toThrow(
			'counts cover 6 lines but the file has 5',
		);
	});

	it('rejects a count that is zero, negative or not an integer', () => {
		for (const counts of [
			[0, 5],
			[-1, 6],
			[1.5, 3.5],
		]) {
			expect(() => splitBlocks(fakeLines(5), counts)).toThrow(
				'block counts must be positive integers',
			);
		}
	});

	it('rejects an empty list of counts for a non-empty file', () => {
		expect(() => splitBlocks(fakeLines(5), [])).toThrow('counts cover 0 lines but the file has 5');
	});
});
