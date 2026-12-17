import errorsSource from '@core/precision/errors/errors.ts?annotated';
import sumSource from '@core/precision/errors/sumOfSquaredErrors.ts?annotated';
import meanSource from '@core/precision/mean.ts?annotated';
import rmseSource from '@core/precision/rmse.ts?annotated';
import r2Source from '@core/precision/r2.ts?annotated';
import costSource from '@/shared/features/cost/cost.ts?annotated';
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

const VERIFY_COMPONENTS = linkTo('project-verify');

const ERRORS_CARD: CodeCard = {
	file: 'precision/errors/errors.ts',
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
	file: 'precision/errors/sumOfSquaredErrors.ts',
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
	file: 'web/src/shared/features/cost/cost.ts',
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

const MEAN_CARD: CodeCard = {
	file: 'precision/mean.ts',
	lines: meanSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.mean.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.mean.p1" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const RMSE_CARD: CodeCard = {
	file: 'precision/rmse.ts',
	lines: rmseSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.rmse.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.rmse.p1"
					ns="docs"
					values={{ rmse: FIGURES.rmse }}
					components={COMPONENTS}
				/>
			</p>
		</>
	),
};

const R2_CARD: CodeCard = {
	file: 'precision/r2.ts',
	lines: r2Source,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.r2.inShort" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.r2.p1"
					ns="docs"
					values={{ meanPrice: FIGURES.meanPrice }}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.r2.p2" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.r2.p3"
					ns="docs"
					values={{ r2: FIGURES.r2 }}
					components={VERIFY_COMPONENTS}
				/>
			</p>
		</>
	),
};

export const BONUS: DocStep[] = [
	{
		id: 'code-errors',
		sectionId: 'codeBonus',
		label: 'core/precision/errors/errors.ts',
		title: <Trans i18nKey="code.errors.title" ns="docs" />,
		card: ERRORS_CARD,
		aside: <CodeFunctionContainer card={ERRORS_CARD} />,
		children: null,
	},
	{
		id: 'code-sum-of-squared-errors',
		sectionId: 'codeBonus',
		label: 'core/precision/errors/sumOfSquaredErrors.ts',
		title: <Trans i18nKey="code.sumOfSquaredErrors.title" ns="docs" />,
		card: SUM_OF_SQUARED_ERRORS_CARD,
		aside: <CodeFunctionContainer card={SUM_OF_SQUARED_ERRORS_CARD} />,
		children: null,
	},
	{
		id: 'code-cost',
		sectionId: 'codeBonus',
		label: 'web/src/shared/features/cost/cost.ts',
		title: <Trans i18nKey="code.cost.title" ns="docs" />,
		card: COST_CARD,
		aside: <CodeFunctionContainer card={COST_CARD} />,
		children: null,
	},
	{
		id: 'code-mean',
		sectionId: 'codeBonus',
		label: 'core/precision/mean.ts',
		title: <Trans i18nKey="code.mean.title" ns="docs" />,
		card: MEAN_CARD,
		aside: <CodeFunctionContainer card={MEAN_CARD} />,
		children: null,
	},
	{
		id: 'code-rmse',
		sectionId: 'codeBonus',
		label: 'core/precision/rmse.ts',
		title: <Trans i18nKey="code.rmse.title" ns="docs" />,
		card: RMSE_CARD,
		aside: <CodeFunctionContainer card={RMSE_CARD} />,
		children: null,
	},
	{
		id: 'code-r2',
		sectionId: 'codeBonus',
		label: 'core/precision/r2.ts',
		title: <Trans i18nKey="code.r2.title" ns="docs" />,
		card: R2_CARD,
		aside: <CodeFunctionContainer card={R2_CARD} />,
		children: null,
	},
];
