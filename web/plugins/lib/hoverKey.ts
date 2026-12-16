import type { SourcePosition } from '../types/PluginTypes.ts';

export function hoverKey({ line, character }: SourcePosition): string {
	return `${line}:${character}`;
}
