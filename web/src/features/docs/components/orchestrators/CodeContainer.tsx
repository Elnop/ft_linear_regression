import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Code } from '@/features/docs/components/presenters/Code.tsx';
import type { AnnotatedLine } from '@/features/docs/DocsTypes.ts';
import { useCodeBlock } from '@/features/docs/hooks/useCodeBlock.ts';

type CodeContainerProps = { lines: AnnotatedLine[] };

export function CodeContainer({ lines }: CodeContainerProps) {
	const { t } = useTranslation('docs');
	const id = useId();
	const block = useCodeBlock(lines);
	return (
		<Code
			rows={block.rows}
			label={t('code.groupLabel')}
			stopKey={block.roving.stopKey}
			groupRef={block.roving.groupRef}
			handlers={block.handlers}
			bubble={{
				tooltip: block.tooltip,
				id,
				label: t('code.definition'),
				ref: block.bubbleRef,
			}}
		/>
	);
}
