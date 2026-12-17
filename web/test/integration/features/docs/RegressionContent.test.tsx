import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { REGRESSION } from '@/features/docs/RegressionContent.tsx';
import { DATA } from '@/shared/features/regression/configs/DatasetConfig.ts';

const THIN_SPACE = ' ';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

async function renderedAside(language: string, id: string) {
	await getI18n().changeLanguage(language);
	const step = REGRESSION.find((candidate) => candidate.id === id);
	const screen = await render(<>{step?.aside}</>);
	return screen.container.querySelector('pre')?.textContent ?? '';
}

function readableKm(km: number, language: 'en' | 'fr'): string {
	return km.toLocaleString(language).replaceAll('\u00a0', THIN_SPACE);
}

test('the dataset formula formats the first samples in english', async () => {
	const [first, second] = DATA;
	const formula = await renderedAside('en', 'regression-dataset');
	const firstLine = `x[1] = ${readableKm(first?.km ?? 0, 'en')} km`;
	const secondLine = `x[2] = ${readableKm(second?.km ?? 0, 'en')} km`;
	expect(formula).toContain(`${firstLine}   y[1] = ${readableKm(first?.price ?? 0, 'en')} €`);
	expect(formula).toContain(`${secondLine}   y[2] = ${readableKm(second?.price ?? 0, 'en')} €`);
	expect(formula).toContain('x[1] = 240,000 km');
	expect(formula).toContain(`m = ${DATA.length}   examples (rows)`);
});

test('the dataset formula formats the first samples in french with a thin space', async () => {
	const formula = await renderedAside('fr', 'regression-dataset');
	expect(formula).toContain(`x[1] = 240${THIN_SPACE}000 km`);
	expect(formula).toContain(`m = ${DATA.length}   exemples (lignes)`);
});

test('the error formula shows a negative error for a prediction below the real price', async () => {
	const formula = await renderedAside('en', 'regression-error');
	const [, real, below] = /real price\s+([\d,]+) €\s+predicted\s+([\d,]+) €/u.exec(formula) ?? [];
	expect(Number(below?.replace(',', ''))).toBeLessThan(Number(real?.replace(',', '')));
	expect(formula).toContain('→ error −1,000');
	expect(formula).toContain('→ error +1,000');
	expect(formula).toContain('→ 1,000,000 in both cases');
});

test('the error formula formats its numbers in french', async () => {
	const formula = await renderedAside('fr', 'regression-error');
	expect(formula).toContain(`→ erreur −1${THIN_SPACE}000`);
	expect(formula).toContain(`→ erreur +1${THIN_SPACE}000`);
	expect(formula).toContain(`→ 1${THIN_SPACE}000${THIN_SPACE}000 dans les deux cas`);
});

test.each([
	['en', 'divided by 2'],
	['fr', 'divisée par 2'],
])('the cost step says J is half the MSE in %s', async (language, wording) => {
	await getI18n().changeLanguage(language);
	const step = REGRESSION.find((candidate) => candidate.id === 'regression-cost');
	const screen = await render(<>{step?.children}</>);
	expect(screen.container.textContent).toContain(wording);
});
