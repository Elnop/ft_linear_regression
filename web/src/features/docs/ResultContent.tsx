import denormalizeSource from '@core/scaling/denormalizeThetas.ts?annotated';
import rmseSource from '@core/metrics/rmse.ts?annotated';
import maeSource from '@core/metrics/mae.ts?annotated';
import r2Source from '@core/metrics/r2.ts?annotated';
import { Trans } from 'react-i18next';
import { CodeFunctionContainer } from '@/features/docs/components/orchestrators/CodeFunctionContainer.tsx';
import { Formula } from '@/features/docs/components/presenters/Formula.tsx';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import type { CodeCard, DocStep } from '@/features/docs/DocsTypes.ts';
import { figures } from '@/features/docs/lib/figures.ts';
import { theoryHref } from '@/features/docs/lib/theoryHref.ts';

const FIGURES = figures();

const COMPONENTS = { code: <code />, strong: <strong /> };

const VERIFY_COMPONENTS = {
	...COMPONENTS,
	theory: <a className="documentation-link" href={theoryHref(THEORY, 'project-verify')} />,
};

const DENORMALIZE_CARD: CodeCard = {
	file: 'scaling/denormalizeThetas.ts',
	lines: denormalizeSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.denormalize.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.denormalize.blocks.returnOpen" ns="docs" components={COMPONENTS} />
			</p>
			<Formula>
				<Trans i18nKey="code.denormalize.blocks.theta0Formula" ns="docs" />
			</Formula>
			<p>
				<Trans
					i18nKey="code.denormalize.blocks.theta0"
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
					i18nKey="code.denormalize.blocks.theta1"
					ns="docs"
					values={{ d1: FIGURES.descent.theta1 }}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.denormalize.blocks.close" ns="docs" components={VERIFY_COMPONENTS} />
			</p>
		</>
	),
};

const RMSE_CARD: CodeCard = {
	file: 'metrics/rmse.ts',
	lines: rmseSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.rmse.blocks.rmseHead" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.rmse.blocks.rmseBody"
					ns="docs"
					values={{ rmse: FIGURES.rmse }}
					components={COMPONENTS}
				/>
			</p>
		</>
	),
};

const MAE_CARD: CodeCard = {
	file: 'metrics/mae.ts',
	lines: maeSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.mae.blocks.maeHead" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.mae.blocks.maeBody"
					ns="docs"
					values={{ mae: FIGURES.mae }}
					components={COMPONENTS}
				/>
			</p>
		</>
	),
};

const R2_CARD: CodeCard = {
	file: 'metrics/r2.ts',
	lines: r2Source,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.r2.blocks.r2Head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.r2.blocks.r2Prices"
					ns="docs"
					values={{ meanPrice: FIGURES.meanPrice }}
					components={COMPONENTS}
				/>
			</p>
			<p>
				<Trans i18nKey="code.r2.blocks.r2Total" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.r2.blocks.r2Residual" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.r2.blocks.r2Guard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.r2.blocks.r2Return"
					ns="docs"
					values={{ r2: FIGURES.r2 }}
					components={VERIFY_COMPONENTS}
				/>
			</p>
		</>
	),
};

export const RESULT: DocStep[] = [
	{
		id: 'code-denormalize',
		sectionId: 'codeDenormalize',
		label: 'core/scaling/denormalizeThetas.ts',
		title: <Trans i18nKey="code.denormalize.title" ns="docs" />,
		card: DENORMALIZE_CARD,
		aside: <CodeFunctionContainer card={DENORMALIZE_CARD} />,
		children: null,
	},
	{
		id: 'code-rmse',
		sectionId: 'codeEvaluate',
		label: 'core/metrics/rmse.ts',
		title: <Trans i18nKey="code.rmse.title" ns="docs" />,
		card: RMSE_CARD,
		aside: <CodeFunctionContainer card={RMSE_CARD} />,
		children: null,
	},
	{
		id: 'code-mae',
		sectionId: 'codeEvaluate',
		label: 'core/metrics/mae.ts',
		title: <Trans i18nKey="code.mae.title" ns="docs" />,
		card: MAE_CARD,
		aside: <CodeFunctionContainer card={MAE_CARD} />,
		children: null,
	},
	{
		id: 'code-r2',
		sectionId: 'codeEvaluate',
		label: 'core/metrics/r2.ts',
		title: <Trans i18nKey="code.r2.title" ns="docs" />,
		card: R2_CARD,
		aside: <CodeFunctionContainer card={R2_CARD} />,
		children: null,
	},
];
