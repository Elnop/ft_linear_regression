import { useMemo } from 'react';
import type { AnnotatedLine, CodeHandlers } from '@/features/docs/DocsTypes.ts';
import { useCodeTooltip } from '@/features/docs/hooks/useCodeTooltip.ts';
import { useRovingFocus } from '@/features/docs/hooks/useRovingFocus.ts';
import { codeRows, focusableKeys } from '@/features/docs/lib/codeRows.ts';

export function useCodeBlock(lines: AnnotatedLine[]) {
	const rows = useMemo(() => codeRows(lines), [lines]);
	const tip = useCodeTooltip();
	const roving = useRovingFocus(useMemo(() => focusableKeys(rows), [rows]));

	const handlers: CodeHandlers = {
		onShow: tip.controls.show,
		onFocusCell: (target, key, text) => {
			roving.setStop(key);
			tip.controls.show(target, key, text);
		},
		onLeave: tip.controls.hideSoon,
		onBlur: tip.controls.hide,
		onKeep: tip.controls.keepOpen,
		onNavigate: roving.navigate,
	};
	return { rows, tooltip: tip.tooltip, bubbleRef: tip.bubbleRef, roving, handlers };
}
