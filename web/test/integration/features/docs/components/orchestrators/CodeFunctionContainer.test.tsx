import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { CodeFunctionContainer } from '@/features/docs/components/orchestrators/CodeFunctionContainer.tsx';
import type { CodeCard } from '@/features/docs/DocsTypes.ts';
import { textOfLines } from '@test-support/textOfLines.ts';

const CARD: CodeCard = {
	file: 'a.ts',
	lines: [[{ text: 'const a = 1;' }], [{ text: 'const b = 2;' }], [{ text: '' }]],
	explanation: (
		<>
			<p>first explanation</p>
			<p>second explanation</p>
		</>
	),
};

function follows(node: Node | null, other: Node | null) {
	return Boolean(
		node && other && node.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING,
	);
}

test('renders the whole file in one code group', async () => {
	const screen = await render(<CodeFunctionContainer card={CARD} />);
	expect(screen.container.querySelectorAll('[role="group"]')).toHaveLength(1);
	expect(screen.container.querySelector('pre')?.textContent).toBe(textOfLines(CARD.lines));
});

test('reads the code before its explanation paragraphs, in order', async () => {
	const screen = await render(<CodeFunctionContainer card={CARD} />);
	const pre = screen.container.querySelector('pre');
	const first = screen.getByText('first explanation').element();
	const second = screen.getByText('second explanation').element();
	expect(follows(pre, first)).toBe(true);
	expect(follows(first, second)).toBe(true);
});
