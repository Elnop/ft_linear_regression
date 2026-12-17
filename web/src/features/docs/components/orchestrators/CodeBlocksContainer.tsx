import { CodeBlockRow } from '@/features/docs/components/presenters/CodeBlockRow.tsx';
import { CodeContainer } from '@/features/docs/components/orchestrators/CodeContainer.tsx';
import type { CodeBlock } from '@/features/docs/DocsTypes.ts';

type CodeBlocksContainerProps = { blocks: CodeBlock[] };

function keyedBlocks(blocks: CodeBlock[]) {
	let startLine = 0;
	return blocks.map((block) => {
		const key = `${block.file}:${startLine}`;
		startLine += block.lines.length;
		return { key, block };
	});
}

export function CodeBlocksContainer({ blocks }: CodeBlocksContainerProps) {
	return (
		<div className="documentation-blocks">
			{keyedBlocks(blocks).map(({ key, block }) => (
				<CodeBlockRow
					key={key}
					code={<CodeContainer lines={block.lines} />}
					explanation={block.explanation}
				/>
			))}
		</div>
	);
}
