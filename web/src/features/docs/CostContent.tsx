import errorsSource from '@core/cost/errors/errors.ts?annotated';
import sumSource from '@core/cost/errors/sumOfSquaredErrors.ts?annotated';
import costSource from '@core/cost/cost.ts?annotated';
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

const ERRORS_CARD: CodeCard = {
	file: 'cost/errors/errors.ts',
	lines: errorsSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.errors.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.errors.p1" ns="docs" components={linkTo('regression-error')} />
			</p>
		</>
	),
};

const SUM_OF_SQUARED_ERRORS_CARD: CodeCard = {
	file: 'cost/errors/sumOfSquaredErrors.ts',
	lines: sumSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.sumOfSquaredErrors.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.sumOfSquaredErrors.p1" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const COST_CARD: CodeCard = {
	file: 'cost/cost.ts',
	lines: costSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.cost.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.cost.p1"
					ns="docs"
					values={{ initialCost: FIGURES.initialCost, finalCost: FIGURES.descent.cost }}
					components={linkTo('regression-cost')}
				/>
			</p>
		</>
	),
};

export const COST: DocStep[] = [
	{
		id: 'code-errors',
		sectionId: 'codeCost',
		label: 'core/cost/errors/errors.ts',
		title: <Trans i18nKey="code.errors.title" ns="docs" />,
		card: ERRORS_CARD,
		aside: <CodeFunctionContainer card={ERRORS_CARD} />,
		children: null,
	},
	{
		id: 'code-sum-of-squared-errors',
		sectionId: 'codeCost',
		label: 'core/cost/errors/sumOfSquaredErrors.ts',
		title: <Trans i18nKey="code.sumOfSquaredErrors.title" ns="docs" />,
		card: SUM_OF_SQUARED_ERRORS_CARD,
		aside: <CodeFunctionContainer card={SUM_OF_SQUARED_ERRORS_CARD} />,
		children: null,
	},
	{
		id: 'code-cost',
		sectionId: 'codeCost',
		label: 'core/cost/cost.ts',
		title: <Trans i18nKey="code.cost.title" ns="docs" />,
		card: COST_CARD,
		aside: <CodeFunctionContainer card={COST_CARD} />,
		children: null,
	},
];
