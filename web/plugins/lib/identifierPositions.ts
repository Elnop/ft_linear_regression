import { KEYWORD_VARIABLE } from '../configs/AnnotateConfig.ts';
import type { HighlightedToken, SourcePosition } from '../types/PluginTypes.ts';
import { colorName } from './colorName.ts';
import { splitIdentifiers } from './splitIdentifiers.ts';

function tokenIdentifiers(token: HighlightedToken, origin: SourcePosition): SourcePosition[] {
	if (colorName(token.color) === KEYWORD_VARIABLE) return [];
	return splitIdentifiers(token.content)
		.filter((piece) => piece.identifier)
		.map((piece) => ({ line: origin.line, character: origin.character + piece.start }));
}

function lineIdentifiers(tokens: HighlightedToken[], line: number): SourcePosition[] {
	let character = 0;
	const positions: SourcePosition[] = [];
	for (const token of tokens) {
		positions.push(...tokenIdentifiers(token, { line, character }));
		character += token.content.length;
	}
	return positions;
}

export function identifierPositions(lines: HighlightedToken[][]): SourcePosition[] {
	return lines.flatMap((tokens, line) => lineIdentifiers(tokens, line));
}
