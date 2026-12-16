import type { RefObject } from 'react';
import { CodeRowView } from '@/features/docs/components/presenters/CodeRowView.tsx';
import { CodeTooltipBubble } from '@/features/docs/components/presenters/CodeTooltipBubble.tsx';
import type { CodeBubble, CodeHandlers, CodeRow } from '@/features/docs/DocsTypes.ts';
import '@/features/docs/styles/code.css';

type CodeProps = {
	rows: CodeRow[];
	label: string;
	stopKey: string | undefined;
	groupRef: RefObject<HTMLPreElement | null>;
	handlers: CodeHandlers;
	bubble: CodeBubble;
};

export function Code({ rows, label, stopKey, groupRef, handlers, bubble }: CodeProps) {
	return (
		<>
			<pre ref={groupRef} className="documentation-code" role="group" aria-label={label}>
				<code>
					{rows.map((row, index) => (
						<CodeRowView
							key={row.key}
							row={row}
							activeKey={bubble.tooltip?.key}
							tooltipId={bubble.id}
							stopKey={stopKey}
							handlers={handlers}
							isLast={index === rows.length - 1}
						/>
					))}
				</code>
			</pre>
			{bubble.tooltip ? (
				<CodeTooltipBubble bubble={bubble} onKeep={handlers.onKeep} onLeave={handlers.onLeave} />
			) : null}
		</>
	);
}
