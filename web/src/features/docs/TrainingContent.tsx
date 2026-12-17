import gradientSource from '@core/gradientStep.ts?annotated';
import trainSource from '@core/trainSteps.ts?annotated';
import defaultsSource from '@core/configs/TrainingConfig.ts?annotated';
import divergedSource from '@core/hasDiverged.ts?annotated';
import finiteSource from '@core/hasFiniteThetas.ts?annotated';
import stableSource from '@core/maxStableLearningRate.ts?annotated';
import { Trans } from 'react-i18next';
import { CodeBlocksContainer } from '@/features/docs/components/orchestrators/CodeBlocksContainer.tsx';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import type { CodeBlockPart, DocStep } from '@/features/docs/DocsTypes.ts';
import { codeBlocks } from '@/features/docs/lib/codeBlocks.ts';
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

const GRADIENT_PARTS: CodeBlockPart[] = [
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.gradientStep.blocks.imports" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.gradientStep.blocks.head" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 4,
		explanation: (
			<Trans i18nKey="code.gradientStep.blocks.init" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.gradientStep.blocks.loopHead" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 4,
		explanation: (
			<Trans
				i18nKey="code.gradientStep.blocks.accumulate"
				ns="docs"
				components={linkTo('descent-gradient')}
			/>
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans
				i18nKey="code.gradientStep.blocks.tmp0"
				ns="docs"
				components={linkTo('descent-formula')}
			/>
		),
	},
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.gradientStep.blocks.tmp1" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.gradientStep.blocks.returnOpen" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.gradientStep.blocks.returnTheta1" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.gradientStep.blocks.close" ns="docs" components={COMPONENTS} />
		),
	},
];

const TRAIN_PARTS: CodeBlockPart[] = [
	{
		lines: 6,
		explanation: (
			<Trans i18nKey="code.trainSteps.blocks.imports" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.trainSteps.blocks.head" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.trainSteps.blocks.options" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.trainSteps.blocks.emptyGuard" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.trainSteps.blocks.rateGuard" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 4,
		explanation: (
			<Trans i18nKey="code.trainSteps.blocks.iterGuard" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans
				i18nKey="code.trainSteps.blocks.normalize"
				ns="docs"
				components={linkTo('project-normalize')}
			/>
		),
	},
	{
		lines: 2,
		explanation: (
			<Trans
				i18nKey="code.trainSteps.blocks.init"
				ns="docs"
				values={{ initialCost: FIGURES.initialCost }}
				components={COMPONENTS}
			/>
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.trainSteps.blocks.gradient" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.trainSteps.blocks.denormalize" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.trainSteps.blocks.cost" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.trainSteps.blocks.yieldStop" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: <Trans i18nKey="code.trainSteps.blocks.close" ns="docs" components={COMPONENTS} />,
	},
];

const DEFAULTS_PARTS: CodeBlockPart[] = [
	{
		lines: 2,
		explanation: <Trans i18nKey="code.defaults.blocks.imports" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 2,
		explanation: (
			<Trans
				i18nKey="code.defaults.blocks.constant"
				ns="docs"
				values={{
					learningRate: FIGURES.learningRate,
					iterations: FIGURES.iterations,
					cost: FIGURES.descent.cost,
				}}
				components={COMPONENTS}
			/>
		),
	},
];

const DIVERGED_PARTS: CodeBlockPart[] = [
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.hasDiverged.blocks.imports" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: <Trans i18nKey="code.hasDiverged.blocks.head" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 3,
		explanation: (
			<Trans
				i18nKey="code.hasDiverged.blocks.body"
				ns="docs"
				values={{
					divergentLearningRate: FIGURES.divergentLearningRate,
					divergenceIteration: FIGURES.divergenceIteration,
				}}
				components={linkTo('descent-learning-rate')}
			/>
		),
	},
];

const FINITE_PARTS: CodeBlockPart[] = [
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.hasFiniteThetas.blocks.imports" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.hasFiniteThetas.blocks.head" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.hasFiniteThetas.blocks.body" ns="docs" components={COMPONENTS} />
		),
	},
];

const STABLE_PARTS: CodeBlockPart[] = [
	{
		lines: 4,
		explanation: (
			<Trans
				i18nKey="code.maxStableLearningRate.blocks.imports"
				ns="docs"
				components={COMPONENTS}
			/>
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.maxStableLearningRate.blocks.head" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.maxStableLearningRate.blocks.kms" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.maxStableLearningRate.blocks.meanKm" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans
				i18nKey="code.maxStableLearningRate.blocks.meanSquaredKm"
				ns="docs"
				components={COMPONENTS}
			/>
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans
				i18nKey="code.maxStableLearningRate.blocks.curvature"
				ns="docs"
				components={COMPONENTS}
			/>
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans
				i18nKey="code.maxStableLearningRate.blocks.return"
				ns="docs"
				values={{
					stableLearningRate: FIGURES.stableLearningRate,
					divergentLearningRate: FIGURES.divergentLearningRate,
					learningRate: FIGURES.learningRate,
				}}
				components={COMPONENTS}
			/>
		),
	},
];

const GRADIENT_BLOCKS = codeBlocks('gradientStep.ts', gradientSource, GRADIENT_PARTS);
const TRAIN_BLOCKS = codeBlocks('trainSteps.ts', trainSource, TRAIN_PARTS);
const DEFAULTS_BLOCKS = codeBlocks('configs/TrainingConfig.ts', defaultsSource, DEFAULTS_PARTS);
const DIVERGED_BLOCKS = codeBlocks('hasDiverged.ts', divergedSource, DIVERGED_PARTS);
const FINITE_BLOCKS = codeBlocks('hasFiniteThetas.ts', finiteSource, FINITE_PARTS);
const STABLE_BLOCKS = codeBlocks('maxStableLearningRate.ts', stableSource, STABLE_PARTS);

export const TRAINING: DocStep[] = [
	{
		id: 'code-gradient',
		sectionId: 'codeStep',
		label: 'core/gradientStep.ts',
		title: <Trans i18nKey="code.gradientStep.title" ns="docs" />,
		blocks: GRADIENT_BLOCKS,
		aside: <CodeBlocksContainer blocks={GRADIENT_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-train',
		sectionId: 'codeLoop',
		label: 'core/trainSteps.ts',
		title: <Trans i18nKey="code.trainSteps.title" ns="docs" />,
		blocks: TRAIN_BLOCKS,
		aside: <CodeBlocksContainer blocks={TRAIN_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-defaults',
		sectionId: 'codeLoop',
		label: 'core/configs/TrainingConfig.ts',
		title: <Trans i18nKey="code.defaults.title" ns="docs" />,
		blocks: DEFAULTS_BLOCKS,
		aside: <CodeBlocksContainer blocks={DEFAULTS_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-has-diverged',
		sectionId: 'codeGuards',
		label: 'core/hasDiverged.ts',
		title: <Trans i18nKey="code.hasDiverged.title" ns="docs" />,
		blocks: DIVERGED_BLOCKS,
		aside: <CodeBlocksContainer blocks={DIVERGED_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-has-finite-thetas',
		sectionId: 'codeGuards',
		label: 'core/hasFiniteThetas.ts',
		title: <Trans i18nKey="code.hasFiniteThetas.title" ns="docs" />,
		blocks: FINITE_BLOCKS,
		aside: <CodeBlocksContainer blocks={FINITE_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-max-stable-rate',
		sectionId: 'codeGuards',
		label: 'core/maxStableLearningRate.ts',
		title: <Trans i18nKey="code.maxStableLearningRate.title" ns="docs" />,
		blocks: STABLE_BLOCKS,
		aside: <CodeBlocksContainer blocks={STABLE_BLOCKS} />,
		children: null,
	},
];
