import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { INTRODUCTION } from '@/features/docs/IntroductionContent.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test('the introduction renders its bold word in each language', async () => {
	const screen = await render(<>{INTRODUCTION[0]?.children}</>);
	await expect.element(screen.getByText('learn', { exact: true })).toBeVisible();
	expect(screen.container.querySelector('strong')?.textContent).toBe('learn');
	await getI18n().changeLanguage('fr');
	await expect.poll(() => screen.container.querySelector('strong')?.textContent).toBe('apprendre');
});
