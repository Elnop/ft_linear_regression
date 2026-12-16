import type { AnnotatedLine, CodeRow } from '@/features/docs/DocsTypes.ts';

export function codeRows(lines: AnnotatedLine[]): CodeRow[] {
	return lines.map((line, row) => {
		let column = 0;
		const cells = line.map((token) => {
			const cell = {
				key: `${row}:${column}`,
				text: token.text,
				...(token.color === undefined ? {} : { style: { color: `var(${token.color})` } }),
				...(token.hover === undefined ? {} : { hover: token.hover }),
			};
			column += token.text.length;
			return cell;
		});
		return { key: String(row), cells };
	});
}

export function focusableKeys(rows: CodeRow[]): string[] {
	return rows
		.flatMap((row) => row.cells.filter((cell) => cell.hover !== undefined))
		.map((cell) => cell.key);
}
