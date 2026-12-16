import { Trans } from 'react-i18next';
import { Formula } from '@/features/docs/components/presenters/Formula.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { figures } from '@/features/docs/lib/figures.ts';

const FIGURES = figures();

const SLOPE = FIGURES.descent.theta1;
const INTERCEPT = Math.round(FIGURES.descent.theta0 / 100) * 100;
const DROP = Math.round((-SLOPE * FIGURES.exampleMileage) / 10) * 10;

export const MATHS: DocStep[] = [
	{
		id: 'maths-notation',
		sectionId: 'maths',
		title: <Trans i18nKey="theory.maths.notation.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans
					i18nKey="theory.maths.notation.formula"
					ns="docs"
					values={{ sampleCount: FIGURES.sampleCount }}
				/>
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.maths.notation.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.maths.notation.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'maths-affine',
		sectionId: 'maths',
		title: <Trans i18nKey="theory.maths.affine.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans
					i18nKey="theory.maths.affine.formula"
					ns="docs"
					values={{
						slope: Math.abs(SLOPE),
						intercept: INTERCEPT,
						mileage: FIGURES.exampleMileage,
						drop: DROP,
						estimate: INTERCEPT - DROP,
					}}
				/>
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.maths.affine.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.maths.affine.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'maths-sigma',
		sectionId: 'maths',
		title: <Trans i18nKey="theory.maths.sigma.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.maths.sigma.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.maths.sigma.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.maths.sigma.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'maths-derivative',
		sectionId: 'maths',
		title: <Trans i18nKey="theory.maths.derivative.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.maths.derivative.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.maths.derivative.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.maths.derivative.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'maths-partial',
		sectionId: 'maths',
		title: <Trans i18nKey="theory.maths.partial.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.maths.partial.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.maths.partial.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.maths.partial.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'maths-composition',
		sectionId: 'maths',
		title: <Trans i18nKey="theory.maths.composition.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.maths.composition.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.maths.composition.p1"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="theory.maths.composition.p2"
						ns="docs"
						components={{ strong: <strong />, code: <code /> }}
					/>
				</p>
			</>
		),
	},
];
