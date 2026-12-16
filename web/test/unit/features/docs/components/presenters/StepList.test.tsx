import { getI18n, Trans } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { StepList } from '@/features/docs/components/presenters/StepList.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';

const STEPS: DocStep[] = [
	{
		id: 'first',
		sectionId: 'tabs',
		section: <Trans i18nKey="tabs.label" ns="docs" />,
		label: <Trans i18nKey="tabs.label" ns="docs" />,
		title: <Trans i18nKey="tabs.theory" ns="docs" />,
		aside: null,
		children: null,
	},
	{
		id: 'second',
		sectionId: 'tabs',
		section: <Trans i18nKey="tabs.label" ns="docs" />,
		label: <Trans i18nKey="tabs.label" ns="docs" />,
		title: <Trans i18nKey="tabs.code" ns="docs" />,
		aside: null,
		children: null,
	},
];

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

function headings(container: HTMLElement) {
	return Array.from(container.querySelectorAll('h3')).map((heading) => heading.textContent);
}

test('each step is an anchored article titled by its message', async () => {
	const screen = await render(<StepList steps={STEPS} prefix="theory" />);
	const ids = Array.from(screen.container.querySelectorAll('article')).map((step) => step.id);
	expect(ids).toStrictEqual(['documentation-theory-1', 'documentation-theory-2']);
	expect(headings(screen.container)).toStrictEqual(['Theory', 'Code']);
});

test('constant step messages follow the language without a new render', async () => {
	const screen = await render(<StepList steps={STEPS} prefix="theory" />);
	await getI18n().changeLanguage('fr');
	await expect.element(screen.getByRole('heading', { name: 'Théorie' })).toBeVisible();
	expect(headings(screen.container)).toStrictEqual(['Théorie', 'Code']);
});
