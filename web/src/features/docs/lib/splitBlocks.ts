import type { AnnotatedLine } from '@/features/docs/DocsTypes.ts';

export function splitBlocks(lines: AnnotatedLine[], counts: number[]): AnnotatedLine[][] {
	if (counts.some((count) => !Number.isInteger(count) || count <= 0)) {
		throw new Error('block counts must be positive integers');
	}
	const covered = counts.reduce((sum, count) => sum + count, 0);
	if (covered !== lines.length) {
		throw new Error(`counts cover ${covered} lines but the file has ${lines.length}`);
	}
	let start = 0;
	return counts.map((count) => {
		const block = lines.slice(start, start + count);
		start += count;
		return block;
	});
}
