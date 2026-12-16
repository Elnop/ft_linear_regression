import { useCallback, useState } from 'react';
import { TOOLTIP_HIDE_DELAY_MS } from '@/features/docs/configs/TooltipConfig.ts';
import { useDelayedAction } from '@/features/docs/hooks/useDelayedAction.ts';

type Shown = { target: HTMLElement; key: string; text: string };

export function useShownTooltip() {
	const [shown, setShown] = useState<Shown | null>(null);
	const hide = useCallback(() => setShown(null), []);
	const delayed = useDelayedAction(hide, TOOLTIP_HIDE_DELAY_MS);
	const show = useCallback(
		(target: HTMLElement, key: string, text: string) => {
			delayed.cancel();
			setShown({ target, key, text });
		},
		[delayed],
	);
	return { shown, show, hide, hideSoon: delayed.run, keepOpen: delayed.cancel };
}
