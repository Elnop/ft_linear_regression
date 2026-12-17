import gradientSource from '@core/training/gradientStep.ts?annotated';
import trainSource from '@core/training/trainSteps.ts?annotated';
import defaultsSource from '@core/configs/TrainingConfig.ts?annotated';
import divergedSource from '@core/guards/hasDiverged.ts?annotated';
import finiteSource from '@core/guards/hasFiniteThetas.ts?annotated';
import computeScaleSource from '@core/scaling/computeScale.ts?annotated';
import normalizeSamplesSource from '@core/scaling/normalizeSamples.ts?annotated';
import denormalizeSource from '@core/scaling/denormalizeThetas.ts?annotated';
import { Trans } from 'react-i18next';
import { CodeFunctionContainer } from '@/features/docs/components/orchestrators/CodeFunctionContainer.tsx';
import { Formula } from '@/features/docs/components/presenters/Formula.tsx';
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

const VERIFY_COMPONENTS = linkTo('project-verify');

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
				<Trans i18nKey="code.trainSteps.p2" ns="docs" components={linkTo('project-normalize')} />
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
					}}
					components={COMPONENTS}
				/>
			</p>
		</>
	),
};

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

const DENORMALIZE_CARD: CodeCard = {
	file: 'scaling/denormalizeThetas.ts',
	lines: denormalizeSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.denormalize.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.denormalize.p1" ns="docs" components={COMPONENTS} />
			</p>
			<Formula>
				<Trans i18nKey="code.denormalize.formula" ns="docs" />
			</Formula>
			<p>
				<Trans
					i18nKey="code.denormalize.p2"
					ns="docs"
					values={{
						n0: FIGURES.normalizedDescent.theta0,
						n1: FIGURES.normalizedDescent.theta1,
						mean: FIGURES.scale.mean,
						std: FIGURES.scale.std,
						d0: FIGURES.descent.theta0,
					}}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans
					i18nKey="code.denormalize.p3"
					ns="docs"
					values={{ d1: FIGURES.descent.theta1 }}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.denormalize.p4" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.denormalize.p5" ns="docs" components={VERIFY_COMPONENTS} />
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

export const TRAINING: DocStep[] = [
	{
		id: 'code-train',
		sectionId: 'codeTraining',
		label: 'core/training/trainSteps.ts',
		title: <Trans i18nKey="code.trainSteps.title" ns="docs" />,
		card: TRAIN_CARD,
		aside: <CodeFunctionContainer card={TRAIN_CARD} />,
		children: null,
	},
	{
		id: 'code-defaults',
		sectionId: 'codeTraining',
		label: 'core/configs/TrainingConfig.ts',
		title: <Trans i18nKey="code.defaults.title" ns="docs" />,
		card: DEFAULTS_CARD,
		aside: <CodeFunctionContainer card={DEFAULTS_CARD} />,
		children: null,
	},
	{
		id: 'code-compute-scale',
		sectionId: 'codeTraining',
		label: 'core/scaling/computeScale.ts',
		title: <Trans i18nKey="code.scale.title" ns="docs" />,
		card: COMPUTE_SCALE_CARD,
		aside: <CodeFunctionContainer card={COMPUTE_SCALE_CARD} />,
		children: null,
	},
	{
		id: 'code-normalize-samples',
		sectionId: 'codeTraining',
		label: 'core/scaling/normalizeSamples.ts',
		title: <Trans i18nKey="code.normalizeSamples.title" ns="docs" />,
		card: NORMALIZE_SAMPLES_CARD,
		aside: <CodeFunctionContainer card={NORMALIZE_SAMPLES_CARD} />,
		children: null,
	},
	{
		id: 'code-gradient',
		sectionId: 'codeTraining',
		label: 'core/training/gradientStep.ts',
		title: <Trans i18nKey="code.gradientStep.title" ns="docs" />,
		card: GRADIENT_CARD,
		aside: <CodeFunctionContainer card={GRADIENT_CARD} />,
		children: null,
	},
	{
		id: 'code-denormalize',
		sectionId: 'codeTraining',
		label: 'core/scaling/denormalizeThetas.ts',
		title: <Trans i18nKey="code.denormalize.title" ns="docs" />,
		card: DENORMALIZE_CARD,
		aside: <CodeFunctionContainer card={DENORMALIZE_CARD} />,
		children: null,
	},
	{
		id: 'code-has-diverged',
		sectionId: 'codeTraining',
		label: 'core/guards/hasDiverged.ts',
		title: <Trans i18nKey="code.hasDiverged.title" ns="docs" />,
		card: DIVERGED_CARD,
		aside: <CodeFunctionContainer card={DIVERGED_CARD} />,
		children: null,
	},
	{
		id: 'code-has-finite-thetas',
		sectionId: 'codeTraining',
		label: 'core/guards/hasFiniteThetas.ts',
		title: <Trans i18nKey="code.hasFiniteThetas.title" ns="docs" />,
		card: FINITE_CARD,
		aside: <CodeFunctionContainer card={FINITE_CARD} />,
		children: null,
	},
];
