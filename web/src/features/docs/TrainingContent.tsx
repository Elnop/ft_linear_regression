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
				<Trans i18nKey="code.gradientStep.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.p1" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.p2" ns="docs" components={linkTo('descent-gradient')} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.p3" ns="docs" components={linkTo('descent-formula')} />
			</p>
			<p>
				<Trans i18nKey="code.gradientStep.p4" ns="docs" components={COMPONENTS} />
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
				<Trans i18nKey="code.trainSteps.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.p1" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.trainSteps.p2"
					ns="docs"
					values={{ initialCost: FIGURES.initialCost }}
					components={linkTo('project-normalize')}
				/>
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.p3" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.trainSteps.p4" ns="docs" components={COMPONENTS} />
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
				<Trans
					i18nKey="code.defaults.p1"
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
				<Trans i18nKey="code.hasFiniteThetas.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.hasFiniteThetas.p1" ns="docs" components={COMPONENTS} />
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
				<Trans i18nKey="code.hasDiverged.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.hasDiverged.p1"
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
				<Trans i18nKey="code.maxStableLearningRate.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.maxStableLearningRate.p1" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.maxStableLearningRate.p2" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.maxStableLearningRate.p3" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.maxStableLearningRate.p4"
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
