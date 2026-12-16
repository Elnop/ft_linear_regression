import { useEffect } from 'react';

export function useDismissOnEscape(active: boolean, dismiss: () => void) {
	useEffect(() => {
		if (!active) return;
		function onKeyDown(event: KeyboardEvent) {
			if (event.key === 'Escape') dismiss();
		}
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, [active, dismiss]);
}
