import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { CostFooter } from '@/features/dashboard/features/regression-readout/components/presenters/CostFooter.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test.each([
	[1, '1', '1 iteration'],
	[1500, '1,500', '1,500 iterations'],
])('writes %i iterations in english', async (count, text, expected) => {
	const screen = await render(<CostFooter iterations={count} iterationsText={text} />);
	await expect.element(screen.getByText(expected, { exact: true })).toBeVisible();
});

test.each([
	[0, '0', '0 itération'],
	[1, '1', '1 itération'],
	[2, '2', '2 itérations'],
])('writes %i iterations in french', async (count, text, expected) => {
	await getI18n().changeLanguage('fr');
	const screen = await render(<CostFooter iterations={count} iterationsText={text} />);
	await expect.element(screen.getByText(expected, { exact: true })).toBeVisible();
});
