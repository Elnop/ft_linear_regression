import { CodeContainer } from '@/features/docs/components/orchestrators/CodeContainer.tsx';
import { CodeFunctionCard } from '@/features/docs/components/presenters/CodeFunctionCard.tsx';
import type { CodeCard } from '@/features/docs/DocsTypes.ts';

type CodeFunctionContainerProps = { card: CodeCard };

export function CodeFunctionContainer({ card }: CodeFunctionContainerProps) {
	return (
		<CodeFunctionCard code={<CodeContainer lines={card.lines} />} explanation={card.explanation} />
	);
}
