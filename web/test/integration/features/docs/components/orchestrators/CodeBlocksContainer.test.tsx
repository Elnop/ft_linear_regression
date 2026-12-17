import { expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { CodeBlocksContainer } from '@/features/docs/components/orchestrators/CodeBlocksContainer.tsx';
import type { CodeBlock } from '@/features/docs/DocsTypes.ts';
import { textOfLines } from '@test-support/textOfLines.ts';

const BLOCKS: CodeBlock[] = [
	{
		file: 'a.ts',
		lines: [[{ text: 'const a = 1;' }], [{ text: '' }]],
		explanation: <p>first explanation</p>,
	},
	{
		file: 'a.ts',
		lines: [[{ text: 'const b = 2;' }]],
		explanation: <p>second explanation</p>,
	},
];

function follows(node: Node, other: Node) {
	return Boolean(node.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING);
}

test('renders one code group and one explanation per block', async () => {
	const screen = await render(<CodeBlocksContainer blocks={BLOCKS} />);
	expect(screen.container.querySelectorAll('[role="group"]')).toHaveLength(2);
	await expect.element(screen.getByText('first explanation')).toBeVisible();
	await expect.element(screen.getByText('second explanation')).toBeVisible();
});

test('reads the code before its explanation', async () => {
	const screen = await render(<CodeBlocksContainer blocks={BLOCKS} />);
	const pres = screen.container.querySelectorAll('pre');
	const first = screen.getByText('first explanation').element();
	const second = screen.getByText('second explanation').element();
	expect(follows(pres[0], first)).toBe(true);
	expect(follows(first, pres[1])).toBe(true);
	expect(follows(pres[1], second)).toBe(true);
});

test('a block keeps its source text', async () => {
	const screen = await render(<CodeBlocksContainer blocks={BLOCKS} />);
	const pres = screen.container.querySelectorAll('pre');
	for (const [index, block] of BLOCKS.entries()) {
		expect(pres[index]?.textContent).toBe(textOfLines(block.lines));
	}
});

function twin(label: string): CodeBlock {
	return {
		file: 'a.ts',
		lines: [[{ text: '}' }], [{ text: '' }]],
		explanation: <p>{label}</p>,
	};
}

test('two blocks with identical text render without a key warning', async () => {
	const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
	const screen = await render(<CodeBlocksContainer blocks={[twin('one'), twin('two')]} />);
	expect(screen.container.querySelectorAll('[role="group"]')).toHaveLength(2);
	expect(error).not.toHaveBeenCalled();
	error.mockRestore();
});
