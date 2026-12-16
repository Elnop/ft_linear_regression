import { getI18n } from 'react-i18next';
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { MATHS } from '@/features/docs/MathsContent.tsx';

async function renderedFormula(language: string, index: number) {
	await getI18n().changeLanguage(language);
	const screen = await render(<>{MATHS[index]?.aside}</>);
	return screen.container.querySelector('pre')?.textContent;
}

test('the affine function formula formats its numbers in english', async () => {
	const formula = await renderedFormula('en', 1);
	expect(formula).toMatch(/a = θ1 ≈ −0\.0214 €\/km/u);
	expect(formula).toMatch(/b = θ0 ≈ 8,500 €/u);
	expect(formula).toContain('f(100,000) ≈ 8,500 − 2,140 = 6,360 €');
	expect(formula).not.toMatch(/-0/u);
});

test('the affine function formula formats its numbers in french', async () => {
	const formula = await renderedFormula('fr', 1);
	expect(formula).toMatch(/a = θ1 ≈ −0,0214 €\/km/u);
	expect(formula).toMatch(/b = θ0 ≈ 8 500 €/u);
	expect(formula).toContain('f(100 000) ≈ 8 500 − 2 140 = 6 360 €');
});

test('the notation formula formats the sample count in english', async () => {
	const formula = await renderedFormula('en', 0);
	expect(formula).toContain('m   number of examples (24)');
});

test('the notation formula formats the sample count in french', async () => {
	const formula = await renderedFormula('fr', 0);
	expect(formula).toContain("m   nombre d'exemples (24)");
});

const NEGATIVE_ZERO_VALUES = {
	slope: Math.abs(-0.000_001),
	intercept: 0,
	mileage: 0,
	drop: 0,
	estimate: 0,
};

test('a slope that rounds to zero keeps a single minus sign in english', async () => {
	await getI18n().changeLanguage('en');
	const formula = getI18n().t('theory.maths.affine.formula', {
		ns: 'docs',
		...NEGATIVE_ZERO_VALUES,
	});
	expect(formula).toContain('≈ −0.0000 €/km');
	expect(formula).not.toMatch(/-0/u);
});

test('a slope that rounds to zero keeps a single minus sign in french', async () => {
	await getI18n().changeLanguage('fr');
	const formula = getI18n().t('theory.maths.affine.formula', {
		ns: 'docs',
		...NEGATIVE_ZERO_VALUES,
	});
	expect(formula).toContain('≈ −0,0000 €/km');
	expect(formula).not.toMatch(/-0/u);
});
