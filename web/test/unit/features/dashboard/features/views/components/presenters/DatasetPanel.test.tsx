import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DatasetPanel } from '@/features/dashboard/features/views/components/presenters/DatasetPanel.tsx';

const ROW = { line: 2, km: '10 000', price: '8 000', estimate: '7 500', gap: '500' };

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test('uses the singular form for one car', async () => {
	const screen = await render(<DatasetPanel rows={[ROW]} />);
	await expect.element(screen.getByText('data.csv · 1 car', { exact: true })).toBeVisible();
});

test('uses the plural form for several cars', async () => {
	const screen = await render(<DatasetPanel rows={[ROW, { ...ROW, line: 3 }]} />);
	await expect.element(screen.getByText('data.csv · 2 cars', { exact: true })).toBeVisible();
});

test('shows the formatted cells as given', async () => {
	const screen = await render(<DatasetPanel rows={[ROW]} />);
	await expect.element(screen.getByRole('cell', { name: '10 000' })).toBeVisible();
	await expect.element(screen.getByRole('cell', { name: '500' })).toBeVisible();
});

test.each([
	[0, 'data.csv · 0 voiture'],
	[1, 'data.csv · 1 voiture'],
	[2, 'data.csv · 2 voitures'],
])('uses the french plural rule for %i rows', async (count, caption) => {
	await getI18n().changeLanguage('fr');
	const rows = Array.from({ length: count }, (_, line) => ({ ...ROW, line }));
	const screen = await render(<DatasetPanel rows={rows} />);
	await expect.element(screen.getByText(caption, { exact: true })).toBeVisible();
});
