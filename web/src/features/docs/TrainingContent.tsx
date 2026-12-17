import gradientSource from '@core/training/gradientStep.ts?annotated';
import trainSource from '@core/training/trainSteps.ts?annotated';
import defaultsSource from '@core/configs/TrainingConfig.ts?annotated';
import divergedSource from '@core/guards/hasDiverged.ts?annotated';
import finiteSource from '@core/guards/hasFiniteThetas.ts?annotated';
import stableSource from '@core/guards/maxStableLearningRate.ts?annotated';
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

const GRADIENT_CARD: CodeCard = {
	file: 'training/gradientStep.ts',
	lines: gradientSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.gradientStep.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.blocks.init" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.blocks.loopHead" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.gradientStep.blocks.accumulate"
					ns="docs"
					components={linkTo('descent-gradient')}
				/>
			</p>
			<p>
				<Trans
					i18nKey="code.gradientStep.blocks.tmp0"
					ns="docs"
					components={linkTo('descent-formula')}
				/>
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.blocks.tmp1" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.blocks.returnOpen" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.blocks.returnTheta1" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.blocks.close" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const TRAIN_CARD: CodeCard = {
	file: 'training/trainSteps.ts',
	lines: trainSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.options" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.emptyGuard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.rateGuard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.iterGuard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.trainSteps.blocks.normalize"
					ns="docs"
					components={linkTo('project-normalize')}
				/>
			</p>
			<p>
				<Trans
					i18nKey="code.trainSteps.blocks.init"
					ns="docs"
					values={{ initialCost: FIGURES.initialCost }}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.gradient" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.denormalize" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.cost" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.yieldStop" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.blocks.close" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const DEFAULTS_CARD: CodeCard = {
	file: 'configs/TrainingConfig.ts',
	lines: defaultsSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.defaults.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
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
			</p>
		</>
	),
};

const FINITE_CARD: CodeCard = {
	file: 'guards/hasFiniteThetas.ts',
	lines: finiteSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.hasFiniteThetas.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.hasFiniteThetas.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.hasFiniteThetas.blocks.body" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const DIVERGED_CARD: CodeCard = {
	file: 'guards/hasDiverged.ts',
	lines: divergedSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.hasDiverged.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.hasDiverged.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.hasDiverged.blocks.body"
					ns="docs"
					values={{
						divergentLearningRate: FIGURES.divergentLearningRate,
						divergenceIteration: FIGURES.divergenceIteration,
					}}
					components={linkTo('descent-learning-rate')}
				/>
			</p>
		</>
	),
};

const STABLE_CARD: CodeCard = {
	file: 'guards/maxStableLearningRate.ts',
	lines: stableSource,
	explanation: (
		<>
			<p>
				<Trans
					i18nKey="code.maxStableLearningRate.blocks.imports"
					ns="docs"
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.maxStableLearningRate.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.maxStableLearningRate.blocks.kms" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.maxStableLearningRate.blocks.meanKm"
					ns="docs"
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans
					i18nKey="code.maxStableLearningRate.blocks.meanSquaredKm"
					ns="docs"
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans
					i18nKey="code.maxStableLearningRate.blocks.curvature"
					ns="docs"
					components={COMPONENTS}
				/>
			</p>
			<p>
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
			</p>
		</>
	),
};

export const TRAINING: DocStep[] = [
	{
		id: 'code-gradient',
		sectionId: 'codeStep',
		label: 'core/training/gradientStep.ts',
		title: <Trans i18nKey="code.gradientStep.title" ns="docs" />,
		card: GRADIENT_CARD,
		aside: <CodeFunctionContainer card={GRADIENT_CARD} />,
		children: null,
	},
	{
		id: 'code-train',
		sectionId: 'codeLoop',
		label: 'core/training/trainSteps.ts',
		title: <Trans i18nKey="code.trainSteps.title" ns="docs" />,
		card: TRAIN_CARD,
		aside: <CodeFunctionContainer card={TRAIN_CARD} />,
		children: null,
	},
	{
		id: 'code-defaults',
		sectionId: 'codeLoop',
		label: 'core/configs/TrainingConfig.ts',
		title: <Trans i18nKey="code.defaults.title" ns="docs" />,
		card: DEFAULTS_CARD,
		aside: <CodeFunctionContainer card={DEFAULTS_CARD} />,
		children: null,
	},
	{
		id: 'code-has-finite-thetas',
		sectionId: 'codeGuards',
		label: 'core/guards/hasFiniteThetas.ts',
		title: <Trans i18nKey="code.hasFiniteThetas.title" ns="docs" />,
		card: FINITE_CARD,
		aside: <CodeFunctionContainer card={FINITE_CARD} />,
		children: null,
	},
	{
		id: 'code-has-diverged',
		sectionId: 'codeGuards',
		label: 'core/guards/hasDiverged.ts',
		title: <Trans i18nKey="code.hasDiverged.title" ns="docs" />,
		card: DIVERGED_CARD,
		aside: <CodeFunctionContainer card={DIVERGED_CARD} />,
		children: null,
	},
	{
		id: 'code-max-stable-rate',
		sectionId: 'codeGuards',
		label: 'core/guards/maxStableLearningRate.ts',
		title: <Trans i18nKey="code.maxStableLearningRate.title" ns="docs" />,
		card: STABLE_CARD,
		aside: <CodeFunctionContainer card={STABLE_CARD} />,
		children: null,
	},
];
