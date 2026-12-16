import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { CodeContainer } from '@/features/docs/components/orchestrators/CodeContainer.tsx';

const LINES = [[{ text: 'const ' }, { text: 'step', hover: 'const step: number' }]];

test('shows the definition on hover, describes the token with it and hides it', async () => {
	const screen = await render(<CodeContainer lines={LINES} />);
	const token = screen.getByText('step');
	await token.hover();
	const tooltip = screen.getByRole('tooltip');
	await expect.element(tooltip).toHaveTextContent('const step: number');
	await expect.element(token).toHaveAttribute('aria-describedby', tooltip.element().id);
	await userEvent.unhover(token);
	await expect.element(tooltip).not.toBeInTheDocument();
});

test('shows the definition on keyboard focus and closes it with Escape', async () => {
	const screen = await render(<CodeContainer lines={LINES} />);
	await userEvent.tab();
	await userEvent.tab();
	await expect.element(screen.getByRole('tooltip')).toHaveTextContent('const step: number');
	await userEvent.keyboard('{Escape}');
	await expect.element(screen.getByRole('tooltip')).not.toBeInTheDocument();
});

test('has no bubble for a token without a definition', async () => {
	const screen = await render(<CodeContainer lines={LINES} />);
	await screen.getByText('const').hover();
	await expect.element(screen.getByRole('tooltip')).not.toBeInTheDocument();
});
