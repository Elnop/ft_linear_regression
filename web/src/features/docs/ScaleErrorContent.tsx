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
				<Trans i18nKey="code.scale.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.scale.blocks.scaleHead"
					ns="docs"
					values={{ kmMin: FIGURES.kmMin, kmMax: FIGURES.kmMax }}
					components={linkTo('project-normalize')}
				/>
			</p>
			<p>
				<Trans i18nKey="code.scale.blocks.emptyGuard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.scale.blocks.meanLine"
					ns="docs"
					values={{ mean: FIGURES.scale.mean }}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.scale.blocks.variance" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.scale.blocks.stdLine"
					ns="docs"
					values={{ std: FIGURES.scale.std }}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.scale.blocks.stdGuard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.scale.blocks.scaleReturn" ns="docs" components={COMPONENTS} />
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
				<Trans
					i18nKey="code.normalizeSamples.blocks.normalizeHead"
					ns="docs"
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans
					i18nKey="code.normalizeSamples.blocks.normalizeBody"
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
				<Trans i18nKey="code.errors.blocks.errorsHead" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.errors.blocks.errorsBody"
					ns="docs"
					components={linkTo('regression-error')}
				/>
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
				<Trans i18nKey="code.sumOfSquaredErrors.blocks.sumHead" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.sumOfSquaredErrors.blocks.sumBody" ns="docs" components={COMPONENTS} />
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
				<Trans i18nKey="code.mean.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.mean.blocks.meanHead" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.mean.blocks.meanBody" ns="docs" components={COMPONENTS} />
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
				<Trans i18nKey="code.cost.blocks.costHead" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.cost.blocks.costBody"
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
