import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { PROJECT } from '@/features/docs/ProjectContent.tsx';
import { figures } from '@/features/docs/lib/figures.ts';

const THIN_SPACE = '\u202f';
const FIGURES = figures();

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

async function renderedStep(language: string, id: string) {
	await getI18n().changeLanguage(language);
	const step = PROJECT.find((candidate) => candidate.id === id);
	const aside = await render(<>{step?.aside}</>);
	const asideText = aside.container.querySelector('pre')?.textContent ?? '';
	const body = await render(<>{step?.children}</>);
	return { asideText, bodyText: body.container.textContent ?? '' };
}

function lines(text: string): string[] {
	return text.split('\n');
}

test('the verification table uses a decimal point in english', async () => {
	const { asideText } = await renderedStep('en', 'project-verify');
	expect(asideText).toContain('least squares');
	expect(asideText).toContain(FIGURES.leastSquares.theta0.toFixed(9));
	expect(asideText).toContain(`−${Math.abs(FIGURES.leastSquares.theta1).toFixed(12)}`);
	expect(asideText).toContain(`R² = ${FIGURES.r2.toFixed(3)}`);
	expect(asideText).not.toContain(',');
});

test('the verification table uses a decimal comma in french', async () => {
	const { asideText } = await renderedStep('fr', 'project-verify');
	expect(asideText).toContain('moindres carrés');
	expect(asideText).toContain(FIGURES.leastSquares.theta0.toFixed(9).replace('.', ','));
	expect(asideText).toContain(
		`−${Math.abs(FIGURES.leastSquares.theta1).toFixed(12).replace('.', ',')}`,
	);
	expect(asideText).toContain(`R² = ${FIGURES.r2.toFixed(3).replace('.', ',')}`);
});

test('the verification table keeps its value columns aligned in both languages', async () => {
	const english = lines((await renderedStep('en', 'project-verify')).asideText);
	const french = lines((await renderedStep('fr', 'project-verify')).asideText);
	const [, englishLeast = '', englishDescent = ''] = english;
	const [, frenchLeast = '', frenchDescent = ''] = french;
	expect(englishLeast.length).toBe(englishDescent.length);
	expect(frenchLeast.length).toBe(frenchDescent.length);
	expect(englishLeast.length).toBe(frenchLeast.length);
	expect(englishLeast.indexOf('−')).toBe(englishDescent.indexOf('−'));
});

test('the verification text groups the iterations by language', async () => {
	const english = await renderedStep('en', 'project-verify');
	expect(english.bodyText).toContain('after 10,000 iterations');
	const french = await renderedStep('fr', 'project-verify');
	expect(french.bodyText).toContain(`après 10${THIN_SPACE}000 itérations`);
});

test('the normalization text formats the mileage range and the scientific figure', async () => {
	const english = await renderedStep('en', 'project-normalize');
	expect(english.bodyText).toContain('The mileage runs from 22,899 to 240,000.');
	expect(english.bodyText).toMatch(/mean of x² is 1\.3 × 10¹⁰\)/u);
	const french = await renderedStep('fr', 'project-normalize');
	expect(french.bodyText).toContain(`Les km vont de 22${THIN_SPACE}899 à 240${THIN_SPACE}000.`);
	expect(french.bodyText).toMatch(/la moyenne de x² vaut 1,3 × 10¹⁰\)/u);
});
