import type { AnnotatedLine } from '@/features/docs/DocsTypes.ts';

export function textOfLines(lines: AnnotatedLine[]): string {
	return lines.map((line) => line.map((token) => token.text).join('')).join('\n');
}
