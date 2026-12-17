import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { TRAINING } from '@/features/docs/TrainingContent.tsx';
import { figures } from '@/features/docs/lib/figures.ts';

const DERIVATION = {
	en: 'θ0n − θ1n · mean / std',
	fr: 'θ0n − θ1n · moyenne / σ',
};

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
	'the denormalization step quotes the figures and the derivation in %s',
	async (language) => {
		const { scale, descent, normalizedDescent } = figures();
		await getI18n().changeLanguage(language);
		const card = TRAINING.find((step) => step.id === 'code-denormalize')?.card;
		const explanations = await render(<>{card?.explanation}</>);
		const text = explanations.container.textContent ?? '';
		expect(text).toContain(formatter(language, 2).format(scale.std));
		expect(text).toContain(formatter(language, 2).format(scale.mean));
		expect(text).toContain(formatter(language, 2).format(descent.theta0));
		expect(text).toContain(formatter(language, 6).format(descent.theta1));
		expect(text).toContain(formatter(language, 2).format(normalizedDescent.theta0));
		expect(text).toContain(formatter(language, 2).format(normalizedDescent.theta1));
		expect(text).toContain(DERIVATION[language]);
	},
);
