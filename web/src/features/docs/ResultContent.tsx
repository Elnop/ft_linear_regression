import normalizeSource from '@core/normalize.ts?annotated';
import { Trans } from 'react-i18next';
import { CodeBlocksContainer } from '@/features/docs/components/orchestrators/CodeBlocksContainer.tsx';
import { Formula } from '@/features/docs/components/presenters/Formula.tsx';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import type { CodeBlockPart, DocStep } from '@/features/docs/DocsTypes.ts';
import { NORMALIZE_SPLIT } from '@/features/docs/ScaleErrorContent.tsx';
import { codeBlocks } from '@/features/docs/lib/codeBlocks.ts';
import { figures } from '@/features/docs/lib/figures.ts';
import { theoryHref } from '@/features/docs/lib/theoryHref.ts';

const FIGURES = figures();

const COMPONENTS = { code: <code />, strong: <strong /> };

const VERIFY_COMPONENTS = {
	...COMPONENTS,
	link: <a className="documentation-link" href={theoryHref(THEORY, 'project-verify')} />,
};

const DENORMALIZE_PARTS: CodeBlockPart[] = [
	{
		lines: 1,
		explanation: <Trans i18nKey="code.denormalize.blocks.head" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.denormalize.blocks.returnOpen" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<>
				<Formula>
					<Trans i18nKey="code.denormalize.blocks.theta0Formula" ns="docs" />
				</Formula>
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
			</>
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans
				i18nKey="code.denormalize.blocks.theta1"
				ns="docs"
				values={{ d1: FIGURES.descent.theta1 }}
				components={COMPONENTS}
			/>
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.denormalize.blocks.close" ns="docs" components={VERIFY_COMPONENTS} />
		),
	},
];

const DENORMALIZE_BLOCKS = codeBlocks('normalize.ts', normalizeSource, DENORMALIZE_PARTS, {
	from: NORMALIZE_SPLIT,
});

export const RESULT: DocStep[] = [
	{
		id: 'code-denormalize',
		sectionId: 'codeDenormalize',
		label: 'core/normalize.ts',
		title: <Trans i18nKey="code.denormalize.title" ns="docs" />,
		blocks: DENORMALIZE_BLOCKS,
		aside: <CodeBlocksContainer blocks={DENORMALIZE_BLOCKS} />,
		children: null,
	},
];
