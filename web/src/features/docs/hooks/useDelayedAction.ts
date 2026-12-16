import { useCallback, useEffect, useMemo, useRef } from 'react';

export function useDelayedAction(action: () => void, delay: number) {
	const timer = useRef<number | undefined>(undefined);

	const cancel = useCallback(() => window.clearTimeout(timer.current), []);

	const run = useCallback(() => {
		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(action, delay);
	}, [action, delay]);

	useEffect(() => cancel, [cancel]);

	return useMemo(() => ({ run, cancel }), [run, cancel]);
}
