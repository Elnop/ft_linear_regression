import { expect, test } from 'vitest';
import estimatePriceSource from '@core/estimatePrice.ts?annotated';
import gradientStepSource from '@core/gradientStep.ts?annotated';
import metricsSource from '@core/metrics.ts?annotated';
import normalizeSource from '@core/normalize.ts?annotated';
import parseDatasetSource from '@core/parseDataset.ts?annotated';
import trainStepsSource from '@core/trainSteps.ts?annotated';
import type { AnnotatedLine } from '@/features/docs/DocsTypes.ts';
import { pick, pickAll } from '@/features/docs/lib/pick.ts';

function textOf(line: AnnotatedLine): string {
	return line.map((token) => token.text).join('');
}

const PICKED: [AnnotatedLine[], string[]][] = [
	[parseDatasetSource, ['parseDataset']],
	[estimatePriceSource, ['estimatePrice']],
	[metricsSource, ['sumOfSquaredErrors', 'cost', 'r2']],
	[gradientStepSource, ['gradientStep']],
	[normalizeSource, ['normalizeSamples', 'denormalizeThetas']],
	[trainStepsSource, ['trainSteps']],
];

test('every core function shown in the documentation is found whole', () => {
	for (const [source, names] of PICKED) {
		for (const name of names) {
			const lines = pick(source, name);
			expect(textOf(lines[0] ?? [])).toMatch(new RegExp(`function\\*? ${name}\\b`, 'u'));
			expect(textOf(lines.at(-1) ?? []), name).toBe('}');
		}
	}
});

test('joins several functions with an empty line', () => {
	const lines = pickAll(metricsSource, ['cost', 'r2']);
	const gap = lines.findIndex((line) => line.length === 0);
	expect(textOf(lines[gap - 1] ?? [])).toBe('}');
	expect(textOf(lines[gap + 1] ?? [])).toMatch(/^export function r2\b/u);
});
