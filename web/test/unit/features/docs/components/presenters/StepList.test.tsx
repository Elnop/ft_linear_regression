import { getI18n, Trans } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { StepList } from '@/features/docs/components/presenters/StepList.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';

const STEPS: DocStep[] = [
	{
		id: 'first',
		sectionId: 'maths',
		title: <Trans i18nKey="tabs.theory" ns="docs" />,
		aside: null,
		children: null,
	},
	{
		id: 'second',
		sectionId: 'maths',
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

function labels(container: HTMLElement) {
	return Array.from(container.querySelectorAll('.documentation-step-label')).map(
		(label) => label.textContent,
	);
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

test('a step without a label of its own is labelled by its section', async () => {
	const screen = await render(<StepList steps={STEPS} prefix="theory" />);
	expect(labels(screen.container)).toStrictEqual(['01Math concepts', '02Documentation sections']);
	await getI18n().changeLanguage('fr');
	await expect
		.poll(() => labels(screen.container))
		.toStrictEqual(['01Notions mathématiques', '02Sections de la documentation']);
});

test('a step with a card gets the card layout class', async () => {
	const steps: DocStep[] = [{ ...STEPS[0], card: { file: 'a.ts', lines: [], explanation: null } }];
	const screen = await render(<StepList steps={steps} prefix="code" />);
	expect(screen.container.querySelector('article')?.classList).toContain('documentation-step-card');
});

test('a step without a card keeps the two columns', async () => {
	const screen = await render(<StepList steps={STEPS} prefix="theory" />);
	expect(screen.container.querySelector('article')?.classList).not.toContain(
		'documentation-step-card',
	);
});
