import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DocumentationPage } from '@/features/docs/components/DocumentationPage.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test('a language change rebuilds the open panel and keeps its tab', async () => {
	const screen = await render(<DocumentationPage />);
	await screen.getByRole('tab', { name: 'Code' }).click();
	const panel = screen.container.querySelector('[role="tabpanel"]');
	expect(panel?.id).toBe('documentation-panel-code');
	await getI18n().changeLanguage('fr');
	await expect.element(screen.getByRole('tab', { name: 'Théorie' })).toBeVisible();
	const rebuilt = screen.container.querySelector('[role="tabpanel"]');
	expect(rebuilt?.id).toBe('documentation-panel-code');
	expect(rebuilt).not.toBe(panel);
});
