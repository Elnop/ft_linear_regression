import type { HoverSource, SourcePosition } from '../types/PluginTypes.ts';
import { hoverKey } from './hoverKey.ts';

export async function hoversOf(
	source: HoverSource,
	file: string,
	positions: SourcePosition[],
): Promise<Map<string, string>> {
	const answers = await Promise.all(
		positions.map((position) => source.hover(file, position.line, position.character)),
	);
	const hovers = new Map<string, string>();
	for (const [index, position] of positions.entries()) {
		const answer = answers[index];
		if (answer !== undefined) hovers.set(hoverKey(position), answer);
	}
	return hovers;
}
