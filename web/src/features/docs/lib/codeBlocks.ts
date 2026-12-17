import type {
	AnnotatedLine,
	CodeBlock,
	CodeBlockPart,
	LineRange,
} from '@/features/docs/DocsTypes.ts';
import { splitBlocks } from '@/features/docs/lib/splitBlocks.ts';

export function codeBlocks(
	file: string,
	lines: AnnotatedLine[],
	parts: CodeBlockPart[],
	range: LineRange = {},
): CodeBlock[] {
	const selected = lines.slice(range.from ?? 0, range.to ?? lines.length);
	const slices = splitBlocks(
		selected,
		parts.map((part) => part.lines),
	);
	return slices.map((slice, index) => ({
		file,
		lines: slice,
		explanation: parts[index].explanation,
	}));
}
