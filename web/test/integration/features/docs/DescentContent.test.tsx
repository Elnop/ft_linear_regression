import { getI18n } from 'react-i18next';
import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { DESCENT } from '@/features/docs/DescentContent.tsx';

async function renderedFormula(language: string) {
	await getI18n().changeLanguage(language);
	const screen = await render(<>{DESCENT[2]?.aside}</>);
	return screen.container.querySelector('pre')?.textContent;
}

test('the learning rate formula formats its numbers in english', async () => {
	const formula = await renderedFormula('en');
	expect(formula).toContain('α = 0.05  →  converges');
	expect(formula).toContain('α = 3     →  diverges at iteration');
});

test('the learning rate formula formats its numbers in french', async () => {
	const formula = await renderedFormula('fr');
	expect(formula).toContain('α = 0,05  →  converge');
	expect(formula).toContain("α = 3     →  diverge à l'itération");
});
