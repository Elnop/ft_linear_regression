import { Trans } from 'react-i18next';
import { Formula } from '@/features/docs/components/presenters/Formula.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { figures } from '@/features/docs/lib/figures.ts';
import { scientificParts } from '@/features/docs/lib/scientificParts.ts';

const FIGURES = figures();

const { descent, leastSquares } = FIGURES;

const COMPONENTS = { code: <code /> };

export const PROJECT: DocStep[] = [
	{
		id: 'project-normalize',
		sectionId: 'project',
		title: <Trans i18nKey="theory.project.normalize.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.project.normalize.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.project.normalize.p1"
						ns="docs"
						values={{
							kmMin: FIGURES.kmMin,
							kmMax: FIGURES.kmMax,
							...scientificParts(FIGURES.meanSquaredKm),
						}}
						components={COMPONENTS}
					/>
				</p>
				<p>
					<Trans i18nKey="theory.project.normalize.p2" ns="docs" components={COMPONENTS} />
				</p>
			</>
		),
	},
	{
		id: 'project-verify',
		sectionId: 'project',
		title: <Trans i18nKey="theory.project.verify.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans
					i18nKey="theory.project.verify.formula"
					ns="docs"
					values={{
						leastSquaresTheta0: leastSquares.theta0,
						leastSquaresTheta1: Math.abs(leastSquares.theta1),
						descentTheta0: descent.theta0,
						descentTheta1: Math.abs(descent.theta1),
						r2: FIGURES.r2,
					}}
				/>
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.project.verify.p1"
						ns="docs"
						values={{ iterations: FIGURES.iterations, learningRate: FIGURES.learningRate }}
						components={COMPONENTS}
					/>
				</p>
				<p>
					<Trans i18nKey="theory.project.verify.p2" ns="docs" />
				</p>
			</>
		),
	},
];
