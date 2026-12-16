import type { HighlightedToken, SourcePosition } from '../types/PluginTypes.ts';
import { splitIdentifiers } from './splitIdentifiers.ts';

function lineIdentifiers(tokens: HighlightedToken[], line: number): SourcePosition[] {
	let offset = 0;
	const positions: SourcePosition[] = [];
	for (const { content } of tokens) {
		for (const piece of splitIdentifiers(content)) {
			if (piece.identifier) positions.push({ line, character: offset + piece.start });
		}
		offset += content.length;
	}
	return positions;
}

export function identifierPositions(lines: HighlightedToken[][]): SourcePosition[] {
	return lines.flatMap((tokens, line) => lineIdentifiers(tokens, line));
}
