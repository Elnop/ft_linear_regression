import { Trans } from 'react-i18next';
import { DescentFigure } from '@/features/docs/components/presenters/DescentFigure.tsx';
import { Formula } from '@/features/docs/components/presenters/Formula.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { figures } from '@/features/docs/lib/figures.ts';

const FIGURES = figures();

export const DESCENT: DocStep[] = [
	{
		id: 'descent-valley',
		sectionId: 'descent',
		title: <Trans i18nKey="theory.descent.valley.title" ns="docs" />,
		aside: <DescentFigure />,
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.descent.valley.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.descent.valley.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'descent-formula',
		sectionId: 'descent',
		title: <Trans i18nKey="theory.descent.formula.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.descent.formula.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.descent.formula.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.descent.formula.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'descent-learning-rate',
		sectionId: 'descent',
		title: <Trans i18nKey="theory.descent.learningRate.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans
					i18nKey="theory.descent.learningRate.formula"
					ns="docs"
					values={{
						learningRate: FIGURES.learningRate,
						divergentLearningRate: FIGURES.divergentLearningRate,
						divergenceIteration: FIGURES.divergenceIteration,
					}}
				/>
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.descent.learningRate.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.descent.learningRate.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'descent-gradient',
		sectionId: 'descent',
		title: <Trans i18nKey="theory.descent.gradient.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.descent.gradient.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.descent.gradient.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.descent.gradient.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
];
