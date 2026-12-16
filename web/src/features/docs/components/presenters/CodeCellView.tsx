import type { CodeCell, CodeHandlers } from '@/features/docs/DocsTypes.ts';

type CodeCellViewProps = {
	cell: CodeCell;
	described: string | undefined;
	isStop: boolean;
	handlers: CodeHandlers;
};

export function CodeCellView({ cell, described, isStop, handlers }: CodeCellViewProps) {
	const { hover } = cell;
	if (hover === undefined) return <span style={cell.style}>{cell.text}</span>;
	return (
		<span
			className="code-hover"
			style={cell.style}
			data-code-key={cell.key}
			tabIndex={isStop ? 0 : -1}
			aria-describedby={described}
			onMouseEnter={(event) => handlers.onShow(event.currentTarget, cell.key, hover)}
			onMouseLeave={handlers.onLeave}
			onFocus={(event) => handlers.onFocusCell(event.currentTarget, cell.key, hover)}
			onBlur={handlers.onBlur}
			onKeyDown={(event) => {
				if (handlers.onNavigate(event.key, cell.key)) event.preventDefault();
			}}
		>
			{cell.text}
		</span>
	);
}
