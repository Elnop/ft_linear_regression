import { Trans } from 'react-i18next';
import { Formula } from '@/features/docs/components/presenters/Formula.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { figures } from '@/features/docs/lib/figures.ts';

const FIGURES = figures();

const [FIRST, SECOND] = FIGURES.firstSamples;

const ERROR_EXAMPLE = {
	realPrice: 6000,
	lowPrice: 5000,
	highPrice: 7000,
	errorSize: 1000,
	squaredError: 1_000_000,
};

const COMPONENTS = { strong: <strong />, code: <code /> };

export const REGRESSION: DocStep[] = [
	{
		id: 'regression-steps',
		sectionId: 'regression',
		label: <Trans i18nKey="theory.regression.steps.label" ns="docs" />,
		title: <Trans i18nKey="theory.regression.steps.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.regression.steps.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans i18nKey="theory.regression.steps.p1" ns="docs" components={COMPONENTS} />
				</p>
				<p>
					<Trans i18nKey="theory.regression.steps.p2" ns="docs" components={COMPONENTS} />
				</p>
			</>
		),
	},
	{
		id: 'regression-dataset',
		sectionId: 'regression',
		label: <Trans i18nKey="theory.regression.dataset.label" ns="docs" />,
		title: <Trans i18nKey="theory.regression.dataset.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans
					i18nKey="theory.regression.dataset.formula"
					ns="docs"
					values={{
						sampleCount: FIGURES.sampleCount,
						firstKm: FIRST.km,
						firstPrice: FIRST.price,
						secondKm: SECOND.km,
						secondPrice: SECOND.price,
					}}
				/>
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans
						i18nKey="theory.regression.dataset.p1"
						ns="docs"
						values={{ sampleCount: FIGURES.sampleCount }}
						components={COMPONENTS}
					/>
				</p>
				<p>
					<Trans i18nKey="theory.regression.dataset.p2" ns="docs" components={COMPONENTS} />
				</p>
			</>
		),
	},
	{
		id: 'regression-model',
		sectionId: 'regression',
		label: <Trans i18nKey="theory.regression.model.label" ns="docs" />,
		title: <Trans i18nKey="theory.regression.model.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.regression.model.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans i18nKey="theory.regression.model.p1" ns="docs" components={COMPONENTS} />
				</p>
				<p>
					<Trans i18nKey="theory.regression.model.p2" ns="docs" components={COMPONENTS} />
				</p>
			</>
		),
	},
	{
		id: 'regression-error',
		sectionId: 'regression',
		label: <Trans i18nKey="theory.regression.error.label" ns="docs" />,
		title: <Trans i18nKey="theory.regression.error.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.regression.error.formula" ns="docs" values={ERROR_EXAMPLE} />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans i18nKey="theory.regression.error.p1" ns="docs" components={COMPONENTS} />
				</p>
				<p>
					<Trans i18nKey="theory.regression.error.p2" ns="docs" components={COMPONENTS} />
				</p>
			</>
		),
	},
	{
		id: 'regression-cost',
		sectionId: 'regression',
		label: <Trans i18nKey="theory.regression.cost.label" ns="docs" />,
		title: <Trans i18nKey="theory.regression.cost.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.regression.cost.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans i18nKey="theory.regression.cost.p1" ns="docs" components={COMPONENTS} />
				</p>
				<p>
					<Trans i18nKey="theory.regression.cost.p2" ns="docs" components={COMPONENTS} />
				</p>
			</>
		),
	},
	{
		id: 'regression-minimize',
		sectionId: 'regression',
		label: <Trans i18nKey="theory.regression.minimize.label" ns="docs" />,
		title: <Trans i18nKey="theory.regression.minimize.title" ns="docs" />,
		aside: (
			<Formula>
				<Trans i18nKey="theory.regression.minimize.formula" ns="docs" />
			</Formula>
		),
		children: (
			<>
				<p>
					<Trans i18nKey="theory.regression.minimize.p1" ns="docs" components={COMPONENTS} />
				</p>
				<p>
					<Trans i18nKey="theory.regression.minimize.p2" ns="docs" components={COMPONENTS} />
				</p>
			</>
		),
	},
];
