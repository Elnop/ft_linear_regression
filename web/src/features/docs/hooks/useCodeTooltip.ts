import { useCallback, useState } from 'react';
import type { CodeTooltip } from '@/features/docs/DocsTypes.ts';
import { useDismissOnEscape } from '@/features/docs/hooks/useDismissOnEscape.ts';
import { tooltipPlacement } from '@/features/docs/lib/tooltipPlacement.ts';

export function useCodeTooltip() {
	const [tooltip, setTooltip] = useState<CodeTooltip | null>(null);

	const hide = useCallback(() => setTooltip(null), []);

	const show = useCallback((target: HTMLElement, key: string, text: string) => {
		const placement = tooltipPlacement(target.getBoundingClientRect(), window.innerWidth);
		setTooltip({ key, text, ...placement });
	}, []);

	useDismissOnEscape(tooltip !== null, hide);

	return { tooltip, show, hide };
}
