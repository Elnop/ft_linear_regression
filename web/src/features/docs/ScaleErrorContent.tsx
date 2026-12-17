import computeScaleSource from '@core/scaling/computeScale.ts?annotated';
import normalizeSamplesSource from '@core/scaling/normalizeSamples.ts?annotated';
import errorsSource from '@core/metrics/errors/errors.ts?annotated';
import sumSource from '@core/metrics/errors/sumOfSquaredErrors.ts?annotated';
import meanSource from '@core/metrics/mean.ts?annotated';
import costSource from '@core/metrics/cost.ts?annotated';
import { Trans } from 'react-i18next';
import { CodeFunctionContainer } from '@/features/docs/components/orchestrators/CodeFunctionContainer.tsx';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import type { CodeCard, DocStep } from '@/features/docs/DocsTypes.ts';
import { figures } from '@/features/docs/lib/figures.ts';
import { theoryHref } from '@/features/docs/lib/theoryHref.ts';

const FIGURES = figures();

const COMPONENTS = { code: <code />, strong: <strong /> };

function linkTo(id: string) {
	return {
		...COMPONENTS,
		theory: <a className="documentation-link" href={theoryHref(THEORY, id)} />,
	};
}

const COMPUTE_SCALE_CARD: CodeCard = {
	file: 'scaling/computeScale.ts',
	lines: computeScaleSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.scale.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.scale.p1"
					ns="docs"
					values={{ kmMin: FIGURES.kmMin, kmMax: FIGURES.kmMax }}
					components={linkTo('project-normalize')}
				/>
			</p>
			<p>
				<Trans
					i18nKey="code.scale.p2"
					ns="docs"
					values={{ mean: FIGURES.scale.mean, std: FIGURES.scale.std }}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.scale.p3" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const NORMALIZE_SAMPLES_CARD: CodeCard = {
	file: 'scaling/normalizeSamples.ts',
	lines: normalizeSamplesSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.normalizeSamples.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.normalizeSamples.p1"
					ns="docs"
					values={{ firstNormalizedKm: FIGURES.firstNormalizedKm }}
					components={COMPONENTS}
				/>
			</p>
		</>
	),
};

const ERRORS_CARD: CodeCard = {
	file: 'metrics/errors/errors.ts',
	lines: errorsSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.errors.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.errors.p1" ns="docs" components={linkTo('regression-error')} />
			</p>
		</>
	),
};

const SUM_OF_SQUARED_ERRORS_CARD: CodeCard = {
	file: 'metrics/errors/sumOfSquaredErrors.ts',
	lines: sumSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.sumOfSquaredErrors.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.sumOfSquaredErrors.p1" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const MEAN_CARD: CodeCard = {
	file: 'metrics/mean.ts',
	lines: meanSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.mean.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.mean.p1" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const COST_CARD: CodeCard = {
	file: 'metrics/cost.ts',
	lines: costSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.cost.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.cost.p1"
					ns="docs"
					values={{ initialCost: FIGURES.initialCost, finalCost: FIGURES.descent.cost }}
					components={linkTo('regression-cost')}
				/>
			</p>
		</>
	),
};

export const SCALE_ERROR: DocStep[] = [
	{
		id: 'code-compute-scale',
		sectionId: 'codeScale',
		label: 'core/scaling/computeScale.ts',
		title: <Trans i18nKey="code.scale.title" ns="docs" />,
		card: COMPUTE_SCALE_CARD,
		aside: <CodeFunctionContainer card={COMPUTE_SCALE_CARD} />,
		children: null,
	},
	{
		id: 'code-normalize-samples',
		sectionId: 'codeScale',
		label: 'core/scaling/normalizeSamples.ts',
		title: <Trans i18nKey="code.normalizeSamples.title" ns="docs" />,
		card: NORMALIZE_SAMPLES_CARD,
		aside: <CodeFunctionContainer card={NORMALIZE_SAMPLES_CARD} />,
		children: null,
	},
	{
		id: 'code-errors',
		sectionId: 'codeError',
		label: 'core/metrics/errors/errors.ts',
		title: <Trans i18nKey="code.errors.title" ns="docs" />,
		card: ERRORS_CARD,
		aside: <CodeFunctionContainer card={ERRORS_CARD} />,
		children: null,
	},
	{
		id: 'code-sum-of-squared-errors',
		sectionId: 'codeError',
		label: 'core/metrics/errors/sumOfSquaredErrors.ts',
		title: <Trans i18nKey="code.sumOfSquaredErrors.title" ns="docs" />,
		card: SUM_OF_SQUARED_ERRORS_CARD,
		aside: <CodeFunctionContainer card={SUM_OF_SQUARED_ERRORS_CARD} />,
		children: null,
	},
	{
		id: 'code-mean',
		sectionId: 'codeError',
		label: 'core/metrics/mean.ts',
		title: <Trans i18nKey="code.mean.title" ns="docs" />,
		card: MEAN_CARD,
		aside: <CodeFunctionContainer card={MEAN_CARD} />,
		children: null,
	},
	{
		id: 'code-cost',
		sectionId: 'codeError',
		label: 'core/metrics/cost.ts',
		title: <Trans i18nKey="code.cost.title" ns="docs" />,
		card: COST_CARD,
		aside: <CodeFunctionContainer card={COST_CARD} />,
		children: null,
	},
];
