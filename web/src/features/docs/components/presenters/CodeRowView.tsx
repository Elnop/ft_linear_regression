import { CodeCellView } from '@/features/docs/components/presenters/CodeCellView.tsx';
import type { CodeHandlers, CodeRow } from '@/features/docs/DocsTypes.ts';

type CodeRowViewProps = {
	row: CodeRow;
	activeKey: string | undefined;
	tooltipId: string;
	stopKey: string | undefined;
	handlers: CodeHandlers;
	isLast: boolean;
};

export function CodeRowView({
	row,
	activeKey,
	tooltipId,
	stopKey,
	handlers,
	isLast,
}: CodeRowViewProps) {
	return (
		<span>
			{row.cells.map((cell) => (
				<CodeCellView
					key={cell.key}
					cell={cell}
					described={cell.key === activeKey ? tooltipId : undefined}
					isStop={cell.key === stopKey}
					handlers={handlers}
				/>
			))}
			{isLast ? null : '\n'}
		</span>
	);
}
