import { TOOLTIP_GAP, TOOLTIP_MARGIN } from '@/features/docs/configs/TooltipConfig.ts';

type Box = { width: number; height: number };

export function tooltipPlacement(
	target: { left: number; top: number; bottom: number },
	bubble: Box,
	viewport: Box,
): { top: number; left: number } {
	const farthestLeft = viewport.width - TOOLTIP_MARGIN - bubble.width;
	const below = target.bottom + TOOLTIP_GAP;
	const fitsBelow = below + bubble.height <= viewport.height - TOOLTIP_MARGIN;
	const top = fitsBelow ? below : target.top - TOOLTIP_GAP - bubble.height;
	return {
		top: Math.max(TOOLTIP_MARGIN, top),
		left: Math.max(TOOLTIP_MARGIN, Math.min(target.left, farthestLeft)),
	};
}
