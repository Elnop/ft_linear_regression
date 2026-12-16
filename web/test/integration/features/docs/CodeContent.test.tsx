import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { CODE } from '@/features/docs/CodeContent.tsx';
import { figures } from '@/features/docs/lib/figures.ts';

const FIGURES = figures();

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

async function renderedStep(language: string, id: string) {
	await getI18n().changeLanguage(language);
	const step = CODE.find((candidate) => candidate.id === id);
	const title = await render(<>{step?.title}</>);
	const aside = await render(<>{step?.aside}</>);
	const body = await render(<>{step?.children}</>);
	return {
		titleText: title.container.textContent ?? '',
		sourceText: aside.container.querySelector('pre')?.textContent ?? '',
		bodyText: body.container.textContent ?? '',
	};
}

test('the estimate step is translated and its source code is untouched', async () => {
	const english = await renderedStep('en', 'code-estimate');
	expect(english.titleText).toBe('Estimating a price');
	expect(english.bodyText).toContain('The line');
	const french = await renderedStep('fr', 'code-estimate');
	expect(french.titleText).toBe('Estimer un prix');
	expect(french.bodyText).toContain('La droite');
	expect(english.sourceText).not.toBe('');
	expect(english.sourceText).toBe(french.sourceText);
});

test('the metrics step formats the r2 by language', async () => {
	expect(FIGURES.r2).toBeGreaterThan(0);
	const english = await renderedStep('en', 'code-metrics');
	expect(english.bodyText).toContain(`${FIGURES.r2.toFixed(3)} on this dataset`);
	const french = await renderedStep('fr', 'code-metrics');
	expect(french.bodyText).toContain(`${FIGURES.r2.toFixed(3).replace('.', ',')} sur ce dataset`);
});

test('every step keeps the same source code in both languages', async () => {
	for (const { id } of CODE) {
		const english = await renderedStep('en', id);
		const french = await renderedStep('fr', id);
		expect(english.sourceText).toBe(french.sourceText);
	}
});

test('the steps keep their bold and code formatting', async () => {
	await getI18n().changeLanguage('en');
	const step = CODE.find((candidate) => candidate.id === 'code-step');
	const body = await render(<>{step?.children}</>);
	expect(body.container.querySelector('strong')?.textContent).toBe('Simultaneous update');
	expect(body.container.querySelectorAll('code').length).toBe(2);
});
