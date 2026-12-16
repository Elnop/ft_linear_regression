import { IDENTIFIER } from '../configs/AnnotateConfig.ts';
import type { IdentifierPiece } from '../types/PluginTypes.ts';

export function splitIdentifiers(content: string): IdentifierPiece[] {
	const pieces: IdentifierPiece[] = [];
	let end = 0;
	for (const { 0: text, index } of content.matchAll(IDENTIFIER)) {
		if (index > end) {
			pieces.push({ text: content.slice(end, index), start: end, identifier: false });
		}
		pieces.push({ text, start: index, identifier: true });
		end = index + text.length;
	}
	if (end < content.length) {
		pieces.push({ text: content.slice(end), start: end, identifier: false });
	}
	return pieces;
}
