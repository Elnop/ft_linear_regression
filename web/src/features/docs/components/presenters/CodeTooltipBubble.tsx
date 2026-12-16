import type { CodeTooltip } from '@/features/docs/DocsTypes.ts';

type CodeTooltipBubbleProps = { tooltip: CodeTooltip; tooltipId: string };

export function CodeTooltipBubble({ tooltip, tooltipId }: CodeTooltipBubbleProps) {
	return (
		<div
			id={tooltipId}
			role="tooltip"
			className="code-tooltip"
			style={{ top: tooltip.top, left: tooltip.left }}
		>
			{tooltip.text}
		</div>
	);
}
