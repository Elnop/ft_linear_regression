import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DocumentationPage } from '@/features/docs/components/DocumentationPage.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test('a language change keeps the open panel and its tab in place', async () => {
	const screen = await render(<DocumentationPage />);
	await screen.getByRole('tab', { name: 'Code' }).click();
	const panel = screen.container.querySelector('[role="tabpanel"]');
	expect(panel?.id).toBe('documentation-panel-code');
	await getI18n().changeLanguage('fr');
	await expect.element(screen.getByRole('tab', { name: 'Théorie' })).toBeVisible();
	const after = screen.container.querySelector('[role="tabpanel"]');
	expect(after?.id).toBe('documentation-panel-code');
	expect(after).toBe(panel);
});
