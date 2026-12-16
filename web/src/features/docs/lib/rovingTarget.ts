export function rovingTarget(keys: string[], from: string, pressed: string): string | undefined {
	const index = keys.indexOf(from);
	if (index < 0) return undefined;
	const targets: Record<string, string | undefined> = {
		ArrowRight: keys[Math.min(index + 1, keys.length - 1)],
		ArrowLeft: keys[Math.max(index - 1, 0)],
		Home: keys[0],
		End: keys.at(-1),
	};
	return Object.hasOwn(targets, pressed) ? targets[pressed] : undefined;
}
