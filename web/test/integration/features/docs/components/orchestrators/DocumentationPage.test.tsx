import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DocumentationPage } from '@/features/docs/components/orchestrators/DocumentationPage.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test('a language change keeps the open panel and its tab in place', async () => {
	const screen = await render(<DocumentationPage languageSwitch={<p>switch</p>} />);
	await screen.getByRole('tab', { name: 'Code' }).click();
	const panel = screen.container.querySelector('[role="tabpanel"]');
	expect(panel?.id).toBe('documentation-panel-code');
	await getI18n().changeLanguage('fr');
	await expect.element(screen.getByRole('tab', { name: 'Théorie' })).toBeVisible();
	const after = screen.container.querySelector('[role="tabpanel"]');
	expect(after?.id).toBe('documentation-panel-code');
	expect(after).toBe(panel);
});

test('the page header shows the language switch it receives', async () => {
	const screen = await render(<DocumentationPage languageSwitch={<p>switch</p>} />);
	await expect.element(screen.getByText('switch')).toBeVisible();
});
