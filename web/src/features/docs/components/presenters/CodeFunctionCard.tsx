import type { ReactNode } from 'react';
import '@/features/docs/styles/function-card.css';

type CodeFunctionCardProps = { code: ReactNode; explanation: ReactNode };

export function CodeFunctionCard({ code, explanation }: CodeFunctionCardProps) {
	return (
		<div className="documentation-function-card">
			{code}
			<div className="documentation-text documentation-function-text">{explanation}</div>
		</div>
	);
}
