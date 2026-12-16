import { useId } from 'react';
import { Code } from '@/features/docs/components/presenters/Code.tsx';
import { useCodeTooltip } from '@/features/docs/hooks/useCodeTooltip.ts';
import type { AnnotatedLine } from '@/features/docs/DocsTypes.ts';
import { codeRows } from '@/features/docs/lib/codeRows.ts';

type CodeContainerProps = { lines: AnnotatedLine[] };

export function CodeContainer({ lines }: CodeContainerProps) {
	const tooltipId = useId();
	const { tooltip, show, hide } = useCodeTooltip();
	return (
		<Code
			rows={codeRows(lines)}
			tooltip={tooltip}
			tooltipId={tooltipId}
			onShow={show}
			onHide={hide}
		/>
	);
}
