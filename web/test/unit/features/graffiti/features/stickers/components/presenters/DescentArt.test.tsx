import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DescentArt } from '@/features/graffiti/features/stickers/components/presenters/DescentArt.tsx';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test('the descent sticker is captioned in english', async () => {
	const screen = await render(
		<svg>
			<DescentArt />
		</svg>,
	);
	expect(screen.container.textContent).toContain('gradient descent');
});

test('the descent sticker is captioned in french', async () => {
	await getI18n().changeLanguage('fr');
	const screen = await render(
		<svg>
			<DescentArt />
		</svg>,
	);
	expect(screen.container.textContent).toContain('descente de gradient');
});
