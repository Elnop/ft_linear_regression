import { describe, expect, it } from 'vitest';
import type { AnnotatedLine } from '@/features/docs/DocsTypes.ts';
import { codeBlocks } from '@/features/docs/lib/codeBlocks.ts';
import { textOfLines } from '@test-support/textOfLines.ts';

const lines: AnnotatedLine[] = ['a', 'b', 'c', 'd', 'e', 'f'].map((text) => [{ text }]);

describe('codeBlocks', () => {
	it('attaches the file and the explanation to each block', () => {
		const blocks = codeBlocks('mean.ts', lines, [
			{ lines: 2, explanation: 'first' },
			{ lines: 4, explanation: 'second' },
		]);
		expect(blocks.map((block) => block.file)).toStrictEqual(['mean.ts', 'mean.ts']);
		expect(blocks.map((block) => block.explanation)).toStrictEqual(['first', 'second']);
		expect(blocks.map((block) => textOfLines(block.lines))).toStrictEqual(['a\nb', 'c\nd\ne\nf']);
	});

	it('a range selects a slice of the file and the counts must cover exactly that slice', () => {
		const range = { from: 2, to: 5 };
		const blocks = codeBlocks('mean.ts', lines, [{ lines: 3, explanation: 'x' }], range);
		expect(textOfLines(blocks[0].lines)).toBe('c\nd\ne');
		expect(() => codeBlocks('mean.ts', lines, [{ lines: 4, explanation: 'x' }], range)).toThrow(
			'counts cover 4 lines but the file has 3',
		);
	});

	it('from alone goes to the end of the file', () => {
		const blocks = codeBlocks('mean.ts', lines, [{ lines: 2, explanation: 'x' }], { from: 4 });
		expect(textOfLines(blocks[0].lines)).toBe('e\nf');
	});
});
