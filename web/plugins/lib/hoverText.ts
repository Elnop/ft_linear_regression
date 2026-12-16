function contentsOf(result: unknown): unknown {
	return typeof result === 'object' && result !== null && 'contents' in result
		? result.contents
		: undefined;
}

function partText(part: unknown): string {
	if (typeof part === 'string') return part;
	return typeof part === 'object' &&
		part !== null &&
		'value' in part &&
		typeof part.value === 'string'
		? part.value
		: '';
}

export function hoverText(result: unknown): string | undefined {
	const contents = contentsOf(result);
	if (contents === undefined) return undefined;
	const parts: unknown[] = Array.isArray(contents) ? contents : [contents];
	const text = parts.map(partText).join('\n').trim();
	return text === '' ? undefined : text;
}
