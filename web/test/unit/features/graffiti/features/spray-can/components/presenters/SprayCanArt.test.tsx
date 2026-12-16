import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { SprayCanArt } from '@/features/graffiti/features/spray-can/components/presenters/SprayCanArt.tsx';
import { fingerprint } from '@test-support/fingerprint.ts';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test('the can draws the same svg as before', async () => {
	const screen = await render(<SprayCanArt />);
	expect(fingerprint(screen.container.innerHTML)).toBe('d5fd6e7e-5aabe0b2');
});

test('the can is named in english', async () => {
	const screen = await render(<SprayCanArt />);
	await expect.element(screen.getByRole('img', { name: 'Paint spray can 42' })).toBeVisible();
});

test('the can is named in french', async () => {
	await getI18n().changeLanguage('fr');
	const screen = await render(<SprayCanArt />);
	await expect.element(screen.getByRole('img', { name: 'Bombe de peinture 42' })).toBeVisible();
});
