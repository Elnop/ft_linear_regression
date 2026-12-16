import { CodeCellView } from '@/features/docs/components/presenters/CodeCellView.tsx';
import { CodeTooltipBubble } from '@/features/docs/components/presenters/CodeTooltipBubble.tsx';
import type { CodeRow, CodeTooltip } from '@/features/docs/DocsTypes.ts';
import '@/features/docs/styles/code.css';

type CodeProps = {
	rows: CodeRow[];
	tooltip: CodeTooltip | null;
	tooltipId: string;
	onShow: (target: HTMLElement, key: string, text: string) => void;
	onHide: () => void;
};

export function Code({ rows, tooltip, tooltipId, onShow, onHide }: CodeProps) {
	return (
		<>
			<pre className="documentation-code" tabIndex={0}>
				<code>
					{rows.map((row, index) => (
						<span key={row.key}>
							{row.cells.map((cell) => (
								<CodeCellView
									key={cell.key}
									cell={cell}
									described={tooltip?.key === cell.key ? tooltipId : undefined}
									onShow={onShow}
									onHide={onHide}
								/>
							))}
							{index < rows.length - 1 ? '\n' : null}
						</span>
					))}
				</code>
			</pre>
			{tooltip ? <CodeTooltipBubble tooltip={tooltip} tooltipId={tooltipId} /> : null}
		</>
	);
}
