import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { SourcesCard } from '@/features/docs/components/presenters/SourcesCard.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

async function links() {
	const screen = await render(<SourcesCard />);
	return Array.from(screen.container.querySelectorAll('a')).map((link) => ({
		href: link.getAttribute('href'),
		text: link.textContent,
	}));
}

test('the video links are titled in english', async () => {
	expect(await links()).toStrictEqual([
		{
			href: 'https://www.youtube.com/watch?v=EUD07IiviJg',
			text: 'ML#1 · Machine Learning course (2019) ↗',
		},
		{
			href: 'https://www.youtube.com/watch?v=wg7-roETbbM',
			text: 'ML#3 · Linear regression (part 1/2) ↗',
		},
		{ href: 'https://www.youtube.com/watch?v=rcl_YRyoLIY', text: 'ML#4 · Gradient descent ↗' },
	]);
});

test('the video links are titled in french', async () => {
	await getI18n().changeLanguage('fr');
	expect((await links()).map((link) => link.text)).toStrictEqual([
		'ML#1 · Formation Machine Learning (2019) ↗',
		'ML#3 · La régression linéaire (partie 1/2) ↗',
		'ML#4 · Descente de gradient ↗',
	]);
});
