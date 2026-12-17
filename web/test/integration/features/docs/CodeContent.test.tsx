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

const CODE_BLOCKS = CODE.flatMap((step) => step.blocks ?? []);

test('core/ has files to show', () => {
	expect(CORE_FILES.length).toBeGreaterThan(0);
});

test.each(CORE_FILES)('$file is shown whole, in order, by the code steps', ({ file, source }) => {
	const blocks = CODE_BLOCKS.filter((block) => block.file === file);
	expect(blocks.length).toBeGreaterThan(0);
	expect(textOfLines(blocks.flatMap((block) => block.lines))).toBe(source);
});

test('every block names a file of core/', () => {
	const files = CORE_FILES.map((entry) => entry.file);
	for (const block of CODE_BLOCKS) {
		expect(files).toContain(block.file);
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
		'code-estimate',
		'code-types',
		'code-scale',
		'code-cost',
		'code-gradient',
		'code-train',
		'code-defaults',
		'code-has-diverged',
		'code-has-finite-thetas',
		'code-max-stable-rate',
		'code-denormalize',
		'code-evaluate',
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
		for (const step of CODE.filter((candidate) => candidate.blocks)) {
			const blocks = step.blocks ?? [];
			const functions = blocks
				.flatMap((block) => block.lines)
				.filter((line) => openings.test(textOfLines([line]))).length;
			const explanations = await render(<>{blocks.map((block) => block.explanation)}</>);
			const sentences = (explanations.container.textContent ?? '').split(marker).length - 1;
			expect(sentences, `${step.id} in ${language}`).toBe(functions);
		}
	}
});

test.each(['en', 'fr'])(
	'every theory link of the code explanations has a text in %s',
	async (language) => {
		await getI18n().changeLanguage(language);
		const aside = await render(<>{CODE.map((step) => step.aside)}</>);
		const links = [...aside.container.querySelectorAll('.documentation-block-text a')];
		expect(links.length).toBeGreaterThan(0);
		expect(aside.container.textContent).not.toContain('<theory');
		for (const link of links) {
			expect(link.textContent?.trim().length).toBeGreaterThan(0);
		}
	},
);
