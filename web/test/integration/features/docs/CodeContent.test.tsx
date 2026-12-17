import { getI18n } from 'react-i18next';
import { afterEach, expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { CODE } from '@/features/docs/CodeContent.tsx';
import { textOfLines } from '@test-support/textOfLines.ts';
import { rawTagsInSteps } from '@test-support/rawTags.tsx';

const CORE_SOURCES = import.meta.glob('@core/**/*.ts', {
	query: '?raw',
	import: 'default',
	eager: true,
});

const CORE_FILES = Object.entries(CORE_SOURCES).map(([key, source]) => ({
	file: key.slice(key.indexOf('core/') + 'core/'.length),
	source: source,
}));

const CARDS = CODE.flatMap((step) => (step.card ? [step.card] : []));

test('core/ has files to show', () => {
	expect(CORE_FILES.length).toBeGreaterThan(0);
});

test.each(CORE_FILES)('$file has exactly one card showing it whole', ({ file, source }) => {
	const cards = CARDS.filter((card) => card.file === file);
	expect(cards).toHaveLength(1);
	expect(textOfLines(cards[0].lines)).toBe(source);
});

test('every card names a file of core/', () => {
	const files = CORE_FILES.map((entry) => entry.file);
	for (const card of CARDS) {
		expect(files).toContain(card.file);
	}
});

test('the cards follow the sections, one per file of core/', () => {
	expect(CARDS.map((card) => card.file)).toStrictEqual([
		'dataset/parseDataset.ts',
		'dataset/parseMileage.ts',
		'types/CoreTypes.ts',
		'model/estimatePrice.ts',
		'scaling/computeScale.ts',
		'scaling/normalizeSamples.ts',
		'metrics/errors/errors.ts',
		'metrics/errors/sumOfSquaredErrors.ts',
		'metrics/mean.ts',
		'metrics/cost.ts',
		'training/gradientStep.ts',
		'training/trainSteps.ts',
		'configs/TrainingConfig.ts',
		'guards/hasFiniteThetas.ts',
		'guards/hasDiverged.ts',
		'guards/maxStableLearningRate.ts',
		'scaling/denormalizeThetas.ts',
		'metrics/rmse.ts',
		'metrics/mae.ts',
		'metrics/r2.ts',
	]);
});

function follows(node: Node | null, other: Node | null) {
	return Boolean(
		node && other && node.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING,
	);
}

test('every card shows its code before its text', async () => {
	const aside = await render(<>{CODE.map((step) => step.aside)}</>);
	const cards = [...aside.container.querySelectorAll('.documentation-function-card')];
	expect(cards).toHaveLength(CARDS.length);
	for (const card of cards) {
		const code = card.querySelector('pre');
		const text = card.querySelector('.documentation-function-text');
		expect(follows(code, text)).toBe(true);
	}
});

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

test('the code steps are listed in section order', () => {
	expect(CODE.map((step) => step.id)).toStrictEqual([
		'code-project',
		'code-cli',
		'code-parse-dataset',
		'code-parse-mileage',
		'code-types',
		'code-estimate',
		'code-compute-scale',
		'code-normalize-samples',
		'code-errors',
		'code-sum-of-squared-errors',
		'code-mean',
		'code-cost',
		'code-gradient',
		'code-train',
		'code-defaults',
		'code-has-finite-thetas',
		'code-has-diverged',
		'code-max-stable-rate',
		'code-denormalize',
		'code-rmse',
		'code-mae',
		'code-r2',
	]);
});

test('the code tab opens with the project layout then the CLI', async () => {
	expect(CODE.slice(0, 2).map((step) => step.id)).toStrictEqual(['code-project', 'code-cli']);
	const english = await renderedStep('en', 'code-cli');
	expect(english.titleText).toBe('The CLI');
	expect(english.sourceText).toContain('$ npm run train');
	const project = await renderedStep('fr', 'code-project');
	expect(project.titleText).toBe('Organisation du projet');
	expect(project.sourceText).toContain('core/');
});

test.each(['fr', 'en'])('no code step shows a raw tag in %s', async (language) => {
	expect(await rawTagsInSteps(language, CODE)).toStrictEqual([]);
});

test('every function opening gets one in-short sentence', async () => {
	const openings = /^(export )?function\*? /u;
	for (const [language, marker] of [
		['en', 'In short:'],
		['fr', 'En bref :'],
	]) {
		await getI18n().changeLanguage(language);
		for (const step of CODE.filter((candidate) => candidate.card)) {
			const card = step.card;
			const functions = (card?.lines ?? []).filter((line) =>
				openings.test(textOfLines([line])),
			).length;
			const explanation = await render(<>{card?.explanation}</>);
			const sentences = (explanation.container.textContent ?? '').split(marker).length - 1;
			expect(sentences, `${step.id} in ${language}`).toBe(functions);
		}
	}
});

test.each(['en', 'fr'])(
	'every theory link of the code explanations has a text in %s',
	async (language) => {
		await getI18n().changeLanguage(language);
		const aside = await render(<>{CODE.map((step) => step.aside)}</>);
		const links = [...aside.container.querySelectorAll('.documentation-function-text a')];
		expect(links.length).toBeGreaterThan(0);
		expect(aside.container.textContent).not.toContain('<theory');
		for (const link of links) {
			expect(link.textContent?.trim().length).toBeGreaterThan(0);
		}
	},
);

test.each([
	['en', 'In short:'],
	['fr', 'En bref :'],
])('every in-short text is exactly one sentence in %s', async (language, marker) => {
	await getI18n().changeLanguage(language);
	const explanation = await render(<>{CODE.map((step) => step.card?.explanation)}</>);
	const inShorts = [...explanation.container.querySelectorAll('p')]
		.map((paragraph) => paragraph.textContent ?? '')
		.filter((text) => text.startsWith(marker));
	expect(inShorts.length).toBeGreaterThan(0);
	for (const text of inShorts) {
		const sentence = text.slice(marker.length).trim();
		expect(sentence.match(/[.!?](\s|$)/gu), text).toHaveLength(1);
		expect(sentence.endsWith('.'), text).toBe(true);
	}
});
