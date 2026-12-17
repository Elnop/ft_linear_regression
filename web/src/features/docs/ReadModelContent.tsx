import datasetSource from '@core/parseDataset.ts?annotated';
import mileageSource from '@core/parseMileage.ts?annotated';
import estimateSource from '@core/estimatePrice.ts?annotated';
import typesSource from '@core/types/CoreTypes.ts?annotated';
import { Trans } from 'react-i18next';
import { CodeBlocksContainer } from '@/features/docs/components/orchestrators/CodeBlocksContainer.tsx';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import type { CodeBlockPart, DocStep } from '@/features/docs/DocsTypes.ts';
import { codeBlocks } from '@/features/docs/lib/codeBlocks.ts';
import { figures } from '@/features/docs/lib/figures.ts';
import { theoryHref } from '@/features/docs/lib/theoryHref.ts';

const FIGURES = figures();

const [FIRST_SAMPLE] = FIGURES.firstSamples;

const COMPONENTS = { code: <code />, strong: <strong /> };

const MODEL_COMPONENTS = {
	...COMPONENTS,
	theory: <a className="documentation-link" href={theoryHref(THEORY, 'regression-model')} />,
};

const DATASET_PARTS: CodeBlockPart[] = [
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.parseDataset.blocks.imports" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.parseDataset.blocks.fieldHead" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.parseDataset.blocks.fieldGuard" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.parseDataset.blocks.fieldReturn" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans i18nKey="code.parseDataset.blocks.head" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 4,
		explanation: (
			<Trans i18nKey="code.parseDataset.blocks.headerGuard" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 5,
		explanation: (
			<Trans i18nKey="code.parseDataset.blocks.loop" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 5,
		explanation: (
			<Trans i18nKey="code.parseDataset.blocks.fields" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 6,
		explanation: (
			<Trans
				i18nKey="code.parseDataset.blocks.values"
				ns="docs"
				values={{
					sampleCount: FIGURES.sampleCount,
					firstKm: FIRST_SAMPLE.km,
					firstPrice: FIRST_SAMPLE.price,
				}}
				components={COMPONENTS}
			/>
		),
	},
	{
		lines: 4,
		explanation: <Trans i18nKey="code.parseDataset.blocks.end" ns="docs" components={COMPONENTS} />,
	},
];

const MILEAGE_PARTS: CodeBlockPart[] = [
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.parseMileage.blocks.head" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.parseMileage.blocks.guard" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 4,
		explanation: <Trans i18nKey="code.parseMileage.blocks.end" ns="docs" components={COMPONENTS} />,
	},
];

const ESTIMATE_PARTS: CodeBlockPart[] = [
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.estimatePrice.blocks.imports" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 1,
		explanation: (
			<Trans i18nKey="code.estimatePrice.blocks.head" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 3,
		explanation: (
			<Trans
				i18nKey="code.estimatePrice.blocks.body"
				ns="docs"
				values={{ mileage: FIGURES.exampleMileage, price: FIGURES.examplePrice }}
				components={MODEL_COMPONENTS}
			/>
		),
	},
];

const TYPES_PARTS: CodeBlockPart[] = [
	{
		lines: 2,
		explanation: <Trans i18nKey="code.types.blocks.sample" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 2,
		explanation: (
			<Trans i18nKey="code.types.blocks.datasetSample" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 2,
		explanation: <Trans i18nKey="code.types.blocks.thetas" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 5,
		explanation: (
			<Trans i18nKey="code.types.blocks.trainOptions" ns="docs" components={COMPONENTS} />
		),
	},
	{
		lines: 2,
		explanation: <Trans i18nKey="code.types.blocks.trainStep" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 2,
		explanation: <Trans i18nKey="code.types.blocks.scale" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 2,
		explanation: <Trans i18nKey="code.types.blocks.metrics" ns="docs" components={COMPONENTS} />,
	},
	{
		lines: 2,
		explanation: <Trans i18nKey="code.types.blocks.costPoint" ns="docs" components={COMPONENTS} />,
	},
];

const DATASET_BLOCKS = codeBlocks('parseDataset.ts', datasetSource, DATASET_PARTS);
const MILEAGE_BLOCKS = codeBlocks('parseMileage.ts', mileageSource, MILEAGE_PARTS);
const ESTIMATE_BLOCKS = codeBlocks('estimatePrice.ts', estimateSource, ESTIMATE_PARTS);
const TYPES_BLOCKS = codeBlocks('types/CoreTypes.ts', typesSource, TYPES_PARTS);

export const READ_MODEL: DocStep[] = [
	{
		id: 'code-parse-dataset',
		sectionId: 'codeRead',
		label: 'core/parseDataset.ts',
		title: <Trans i18nKey="code.parseDataset.title" ns="docs" />,
		blocks: DATASET_BLOCKS,
		aside: <CodeBlocksContainer blocks={DATASET_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-parse-mileage',
		sectionId: 'codeRead',
		label: 'core/parseMileage.ts',
		title: <Trans i18nKey="code.parseMileage.title" ns="docs" />,
		blocks: MILEAGE_BLOCKS,
		aside: <CodeBlocksContainer blocks={MILEAGE_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-estimate',
		sectionId: 'codeModel',
		label: 'core/estimatePrice.ts',
		title: <Trans i18nKey="code.estimatePrice.title" ns="docs" />,
		blocks: ESTIMATE_BLOCKS,
		aside: <CodeBlocksContainer blocks={ESTIMATE_BLOCKS} />,
		children: null,
	},
	{
		id: 'code-types',
		sectionId: 'codeModel',
		label: 'core/types/CoreTypes.ts',
		title: <Trans i18nKey="code.types.title" ns="docs" />,
		blocks: TYPES_BLOCKS,
		aside: <CodeBlocksContainer blocks={TYPES_BLOCKS} />,
		children: null,
	},
];
