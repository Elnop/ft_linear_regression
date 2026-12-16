import type { AnnotatedLine } from '../../src/features/docs/DocsTypes.ts';
import { ALIAS_PREFIX, CSS_VARIABLE, FOREGROUND_VARIABLE } from '../configs/AnnotateConfig.ts';
import type { HighlightedToken } from '../types/PluginTypes.ts';
import { hoverKey } from './hoverKey.ts';
import { splitIdentifiers } from './splitIdentifiers.ts';

function colorName(color: string | undefined): string | undefined {
	const name = color === undefined ? undefined : CSS_VARIABLE.exec(color)?.[1];
	return name === FOREGROUND_VARIABLE ? undefined : name;
}

function cleanHover(text: string): string {
	return text.startsWith(ALIAS_PREFIX) ? text.slice(ALIAS_PREFIX.length) : text;
}

function annotateToken(
	token: HighlightedToken,
	origin: { line: number; offset: number },
	hovers: ReadonlyMap<string, string>,
): AnnotatedLine {
	const color = colorName(token.color);
	return splitIdentifiers(token.content).map((piece) => {
		const found = piece.identifier
			? hovers.get(hoverKey({ line: origin.line, character: origin.offset + piece.start }))
			: undefined;
		return {
			text: piece.text,
			...(color === undefined ? {} : { color }),
			...(found === undefined ? {} : { hover: cleanHover(found) }),
		};
	});
}

function annotateLine(
	tokens: HighlightedToken[],
	line: number,
	hovers: ReadonlyMap<string, string>,
): AnnotatedLine {
	let offset = 0;
	const annotated: AnnotatedLine = [];
	for (const token of tokens) {
		annotated.push(...annotateToken(token, { line, offset }, hovers));
		offset += token.content.length;
	}
	return annotated;
}

export function annotateLines(
	lines: HighlightedToken[][],
	hovers: ReadonlyMap<string, string>,
): AnnotatedLine[] {
	return lines.map((tokens, line) => annotateLine(tokens, line, hovers));
}
