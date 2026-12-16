import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { TableOfContentsGroup } from '@/features/docs/components/presenters/TableOfContentsGroup.tsx';
import type { TableOfContentsSection } from '@/features/docs/DocsTypes.ts';

const SECTION: TableOfContentsSection = {
	id: 'descent',
	items: [
		{ step: { id: 'a', sectionId: 'descent', title: 'A', aside: null, children: null }, index: 0 },
	],
};

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

function title(container: HTMLElement) {
	return container.querySelector('.table-of-contents-title')?.textContent;
}

test('a section is titled once, from its id, in the active language', async () => {
	const screen = await render(<TableOfContentsGroup section={SECTION} prefix="theory" />);
	expect(title(screen.container)).toBe('Gradient descent');
	await getI18n().changeLanguage('fr');
	await expect.element(screen.getByText('Descente de gradient')).toBeVisible();
	expect(title(screen.container)).toBe('Descente de gradient');
});
