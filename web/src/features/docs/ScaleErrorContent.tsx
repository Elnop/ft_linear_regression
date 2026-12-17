import normalizeSource from '@core/normalize.ts?annotated';
import metricsSource from '@core/metrics.ts?annotated';
import { Trans } from 'react-i18next';
import { CodeBlocksContainer } from '@/features/docs/components/orchestrators/CodeBlocksContainer.tsx';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import type { CodeBlockPart, DocStep } from '@/features/docs/DocsTypes.ts';
import { codeBlocks } from '@/features/docs/lib/codeBlocks.ts';
import { figures } from '@/features/docs/lib/figures.ts';
import { theoryHref } from '@/features/docs/lib/theoryHref.ts';

export const NORMALIZE_SPLIT = 16;
export const METRICS_SPLIT = 19;

const FIGURES = figures();

const COMPONENTS = { code: <code />, strong: <strong /> };

function linkTo(id: string) {
	return {
		...COMPONENTS,
		theory: <a className="documentation-link" href={theoryHref(THEORY, id)} />,
	};
}

const SCALE_PARTS: CodeBlockPart[] = [
	{
		lines: 2,
		explanation: <Trans i18nKey="code.scale.blocks.imports" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 1,
		explanation: (
			<Trans
				i18nKey="code.scale.blocks.scaleHead"
				ns="docs"
				values={{ kmMin: FIGURES.kmMin, kmMax: FIGURES.kmMax }}
				components={linkTo('project-normalize')}
			/>
		),
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.scale.blocks.emptyGuard" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 1,
		explanation: (
			<Trans
				i18nKey="code.scale.blocks.meanLine"
				ns="docs"
				values={{ mean: FIGURES.scale.mean }}
				components={COMPONENTS}
			/>
		),
	},
	{
		lines: 2,
		explanation: <Trans i18nKey="code.scale.blocks.variance" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 1,
		explanation: (
			<Trans
				i18nKey="code.scale.blocks.stdLine"
				ns="docs"
				values={{ std: FIGURES.scale.std }}
				components={COMPONENTS}
			/>
		),
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.scale.blocks.stdGuard" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.scale.blocks.scaleReturn" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.scale.blocks.normalizeHead" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans
				i18nKey="code.scale.blocks.normalizeBody"
				ns="docs"
				values={{ firstNormalizedKm: FIGURES.firstNormalizedKm }}
				components={COMPONENTS}
			/>
		),
	},
];

const COST_PARTS: CodeBlockPart[] = [
	{
		lines: 3,
		explanation: <Trans i18nKey="code.cost.blocks.imports" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.cost.blocks.meanHead" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 3,
		explanation: <Trans i18nKey="code.cost.blocks.meanBody" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.cost.blocks.errorsHead" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 3,
		explanation: (
			<Trans
				i18nKey="code.cost.blocks.errorsBody"
				ns="docs"
				components={linkTo('regression-error')}
			/>
		),
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.cost.blocks.sumHead" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 3,
		explanation: <Trans i18nKey="code.cost.blocks.sumBody" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.cost.blocks.costHead" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 3,
		explanation: (
			<Trans
				i18nKey="code.cost.blocks.costBody"
				ns="docs"
				values={{ initialCost: FIGURES.initialCost, finalCost: FIGURES.descent.cost }}
				components={linkTo('regression-cost')}
			/>
		),
	},
];

const SCALE_BLOCKS = codeBlocks('normalize.ts', normalizeSource, SCALE_PARTS, {
	to: NORMALIZE_SPLIT,
});
const COST_BLOCKS = codeBlocks('metrics.ts', metricsSource, COST_PARTS, { to: METRICS_SPLIT });

export const SCALE_ERROR: DocStep[] = [
	{
		id: 'code-scale',
		sectionId: 'codeScale',
		label: 'core/normalize.ts',
		title: <Trans i18nKey="code.scale.title" ns="docs" />,
		blocks: SCALE_BLOCKS,
		aside: <CodeBlocksContainer blocks={SCALE_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-cost',
		sectionId: 'codeError',
		label: 'core/metrics.ts',
		title: <Trans i18nKey="code.cost.title" ns="docs" />,
		blocks: COST_BLOCKS,
		aside: <CodeBlocksContainer blocks={COST_BLOCKS} />,
		children: null,
	},
];
