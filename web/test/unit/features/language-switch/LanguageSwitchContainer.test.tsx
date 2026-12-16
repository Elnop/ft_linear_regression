import { getI18n } from 'react-i18next';
import { afterEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { LanguageSwitchContainer } from '@/features/language-switch/LanguageSwitchContainer.tsx';

describe('LanguageSwitchContainer', () => {
	afterEach(async () => {
		await getI18n().changeLanguage('en');
	});

	it('marks the current language and switches to the one picked', async () => {
		const screen = await render(<LanguageSwitchContainer />);
		const english = screen.getByRole('button', { name: 'EN', exact: true });
		const french = screen.getByRole('button', { name: 'FR', exact: true });
		await expect.element(english).toHaveAttribute('aria-pressed', 'true');
		await french.click();
		await expect.element(french).toHaveAttribute('aria-pressed', 'true');
		await expect.element(english).toHaveAttribute('aria-pressed', 'false');
		const group = screen.getByRole('group', { name: 'Langue' });
		await expect.element(group).toBeVisible();
		expect(group.element().classList.contains('dashboard-hit')).toBe(false);
	});
});
