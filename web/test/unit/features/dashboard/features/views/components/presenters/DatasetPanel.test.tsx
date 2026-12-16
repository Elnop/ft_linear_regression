import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DatasetPanel } from '@/features/dashboard/features/views/components/presenters/DatasetPanel.tsx';

const ROW = { km: 10_000, price: 8_000, line: 2, estimate: 7_500 };

test('uses the singular form for one car', async () => {
	const screen = await render(<DatasetPanel rows={[ROW]} />);
	await expect.element(screen.getByText('data.csv · 1 car', { exact: true })).toBeVisible();
});

test('uses the plural form for several cars', async () => {
	const screen = await render(<DatasetPanel rows={[ROW, { ...ROW, line: 3 }]} />);
	await expect.element(screen.getByText('data.csv · 2 cars', { exact: true })).toBeVisible();
});
