import {
	TOOLTIP_GAP,
	TOOLTIP_MARGIN,
	TOOLTIP_MAX_WIDTH,
} from '@/features/docs/configs/TooltipConfig.ts';

export function tooltipPlacement(
	target: { left: number; bottom: number },
	viewportWidth: number,
): { top: number; left: number } {
	const farthestLeft = viewportWidth - TOOLTIP_MARGIN - TOOLTIP_MAX_WIDTH;
	return {
		top: target.bottom + TOOLTIP_GAP,
		left: Math.max(TOOLTIP_MARGIN, Math.min(target.left, farthestLeft)),
	};
}
