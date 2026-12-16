import { useCallback, useRef, useState } from 'react';
import { rovingTarget } from '@/features/docs/lib/rovingTarget.ts';

export function useRovingFocus(keys: string[]) {
	const groupRef = useRef<HTMLPreElement>(null);
	const [stop, setStop] = useState<string | undefined>(undefined);
	const stopKey = stop !== undefined && keys.includes(stop) ? stop : keys[0];

	const navigate = useCallback(
		(pressed: string, from: string) => {
			const target = rovingTarget(keys, from, pressed);
			if (target === undefined) return false;
			groupRef.current?.querySelector<HTMLElement>(`[data-code-key="${target}"]`)?.focus();
			return true;
		},
		[keys],
	);

	return { groupRef, stopKey, setStop, navigate };
}
