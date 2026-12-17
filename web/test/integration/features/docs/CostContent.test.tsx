import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { COST } from '@/features/docs/CostContent.tsx';
import { figures } from '@/features/docs/lib/figures.ts';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

test.each(['fr', 'en'] as const)('the cost chapter quotes the costs in %s', async (language) => {
	const { initialCost, descent } = figures();
	await getI18n().changeLanguage(language);
	const explanations = await render(<>{COST.map((step) => step.card?.explanation)}</>);
	const text = explanations.container.textContent ?? '';
	expect(text).toContain(new Intl.NumberFormat(language).format(initialCost));
	expect(text).toContain(new Intl.NumberFormat(language).format(descent.cost));
});
