import type { AnnotatedLine } from '@/features/docs/DocsTypes.ts';

function textOf(line: AnnotatedLine): string {
	return line.map((token) => token.text).join('');
}

export function pick(lines: AnnotatedLine[], name: string): AnnotatedLine[] {
	const opening = new RegExp(`^(export )?function\\*? ${name}\\b`, 'u');
	const start = lines.findIndex((line) => opening.test(textOf(line)));
	if (start < 0) throw new Error(`function ${name} not found`);
	const end = lines.findIndex((line, i) => i > start && textOf(line) === '}');
	if (end < 0) throw new Error(`function ${name} has no closing brace`);
	return lines.slice(start, end + 1);
}

export function pickAll(lines: AnnotatedLine[], names: string[]): AnnotatedLine[] {
	return names.flatMap((name, index) => [...(index > 0 ? [[]] : []), ...pick(lines, name)]);
}
