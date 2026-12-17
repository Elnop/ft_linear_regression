import type { ReactNode } from 'react';
import '@/features/docs/styles/blocks.css';

type CodeBlockRowProps = { code: ReactNode; explanation: ReactNode };

export function CodeBlockRow({ code, explanation }: CodeBlockRowProps) {
	return (
		<div className="documentation-block-row">
			{code}
			<div className="documentation-text documentation-block-text">{explanation}</div>
		</div>
	);
}
