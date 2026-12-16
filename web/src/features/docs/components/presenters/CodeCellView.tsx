import type { CodeCell } from '@/features/docs/DocsTypes.ts';

type CodeCellViewProps = {
	cell: CodeCell;
	described: string | undefined;
	onShow: (target: HTMLElement, key: string, text: string) => void;
	onHide: () => void;
};

export function CodeCellView({ cell, described, onShow, onHide }: CodeCellViewProps) {
	const { hover } = cell;
	if (hover === undefined) return <span style={cell.style}>{cell.text}</span>;
	return (
		<span
			className="code-hover"
			style={cell.style}
			tabIndex={0}
			aria-describedby={described}
			onMouseEnter={(event) => onShow(event.currentTarget, cell.key, hover)}
			onMouseLeave={onHide}
			onFocus={(event) => onShow(event.currentTarget, cell.key, hover)}
			onBlur={onHide}
		>
			{cell.text}
		</span>
	);
}
