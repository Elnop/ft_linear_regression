import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { CodeContainer } from '@/features/docs/components/orchestrators/CodeContainer.tsx';

const LINES = [
	[
		{ text: 'const ' },
		{ text: 'first', hover: 'const first: number' },
		{ text: ' = ' },
		{ text: 'second', hover: 'const second: string' },
	],
	[{ text: 'third', hover: 'const third: boolean' }],
];

test('shows the definition on hover and describes the token with it', async () => {
	const screen = await render(<CodeContainer lines={LINES} />);
	const token = screen.getByText('first');
	await token.hover();
	const tooltip = screen.getByRole('tooltip');
	await expect.element(tooltip).toHaveTextContent('const first: number');
	await expect.element(token).toHaveAttribute('aria-describedby', tooltip.element().id);
	await userEvent.unhover(token);
	await expect.element(tooltip).not.toBeInTheDocument();
});

test('has no bubble for a token without a definition', async () => {
	const screen = await render(<CodeContainer lines={LINES} />);
	await screen.getByText('const').hover();
	await expect.element(screen.getByRole('tooltip')).not.toBeInTheDocument();
});

test('keeps the bubble while the pointer is over it and closes it on leaving', async () => {
	const screen = await render(<CodeContainer lines={LINES} />);
	await screen.getByText('first').hover();
	const tooltip = screen.getByRole('tooltip');
	await tooltip.hover();
	await new Promise((resolve) => setTimeout(resolve, 400));
	await expect.element(tooltip).toBeInTheDocument();
	await userEvent.unhover(tooltip);
	await expect.element(tooltip).not.toBeInTheDocument();
});

test('has one tab stop that the arrows, Home and End move along', async () => {
	const screen = await render(<CodeContainer lines={LINES} />);
	await expect.element(screen.getByRole('group')).toHaveAccessibleName(/arrow keys/u);
	await userEvent.tab();
	const tooltip = screen.getByRole('tooltip');
	await expect.element(tooltip).toHaveTextContent('const first: number');
	await userEvent.keyboard('{ArrowRight}');
	await expect.element(tooltip).toHaveTextContent('const second: string');
	await userEvent.keyboard('{End}');
	await expect.element(tooltip).toHaveTextContent('const third: boolean');
	await userEvent.keyboard('{ArrowLeft}{Home}');
	await expect.element(tooltip).toHaveTextContent('const first: number');
	expect(screen.container.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
});

test('closes with Escape but not when the page scrolls', async () => {
	const screen = await render(<CodeContainer lines={LINES} />);
	await userEvent.tab();
	const tooltip = screen.getByRole('tooltip');
	await expect.element(tooltip).toBeInTheDocument();
	document.dispatchEvent(new Event('scroll'));
	await expect.element(tooltip).toBeInTheDocument();
	await userEvent.keyboard('{Escape}');
	await expect.element(tooltip).not.toBeInTheDocument();
});
