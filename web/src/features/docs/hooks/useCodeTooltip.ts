import type { CodeTooltip } from '@/features/docs/DocsTypes.ts';
import { useDismissOnEscape } from '@/features/docs/hooks/useDismissOnEscape.ts';
import { useShownTooltip } from '@/features/docs/hooks/useShownTooltip.ts';
import { useTooltipPlacement } from '@/features/docs/hooks/useTooltipPlacement.ts';

export function useCodeTooltip() {
	const state = useShownTooltip();
	const { bubbleRef, placement } = useTooltipPlacement(state.shown?.target ?? null);
	useDismissOnEscape(state.shown !== null, state.hide);

	const tooltip: CodeTooltip | null = state.shown && {
		key: state.shown.key,
		text: state.shown.text,
		style: {
			top: placement?.top ?? 0,
			left: placement?.left ?? 0,
			visibility: placement ? 'visible' : 'hidden',
		},
	};
	return { tooltip, bubbleRef, controls: state };
}
