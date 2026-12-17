import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { BONUS } from '@/features/docs/BonusContent.tsx';
import { figures } from '@/features/docs/lib/figures.ts';

afterEach(async () => {
	await getI18n().changeLanguage('en');
});

function formatter(language: string, digits: number) {
	return new Intl.NumberFormat(language, {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits,
	});
}

test.each(['fr', 'en'] as const)(
	'the bonus chapter quotes the cost and the metrics in %s',
	async (language) => {
		const { rmse, meanPrice, r2, initialCost, descent } = figures();
		await getI18n().changeLanguage(language);
		const explanations = await render(<>{BONUS.map((step) => step.card?.explanation)}</>);
		const text = explanations.container.textContent ?? '';
		expect(text).toContain(formatter(language, 2).format(rmse));
		expect(text).toContain(formatter(language, 2).format(meanPrice));
		expect(text).toContain(formatter(language, 3).format(r2));
		expect(text).toContain(new Intl.NumberFormat(language).format(initialCost));
		expect(text).toContain(new Intl.NumberFormat(language).format(descent.cost));
	},
);
