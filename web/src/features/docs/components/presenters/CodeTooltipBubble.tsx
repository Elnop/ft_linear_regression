import { createPortal } from 'react-dom';
import type { CodeBubble } from '@/features/docs/DocsTypes.ts';

type CodeTooltipBubbleProps = {
	bubble: CodeBubble;
	onKeep: () => void;
	onLeave: () => void;
};

export function CodeTooltipBubble({ bubble, onKeep, onLeave }: CodeTooltipBubbleProps) {
	return createPortal(
		<aside aria-label={bubble.label}>
			<div
				ref={bubble.ref}
				id={bubble.id}
				role="tooltip"
				className="code-tooltip"
				style={bubble.tooltip?.style}
				onMouseEnter={onKeep}
				onMouseLeave={onLeave}
			>
				{bubble.tooltip?.text}
			</div>
		</aside>,
		document.body,
	);
}
