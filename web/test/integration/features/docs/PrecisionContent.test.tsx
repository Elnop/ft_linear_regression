import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { PRECISION } from '@/features/docs/PrecisionContent.tsx';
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
	'the precision chapter quotes the metrics in %s',
	async (language) => {
		const { rmse, meanPrice, r2 } = figures();
		await getI18n().changeLanguage(language);
		const explanations = await render(<>{PRECISION.map((step) => step.card?.explanation)}</>);
		const text = explanations.container.textContent ?? '';
		expect(text).toContain(formatter(language, 2).format(rmse));
		expect(text).toContain(formatter(language, 2).format(meanPrice));
		expect(text).toContain(formatter(language, 3).format(r2));
	},
);
