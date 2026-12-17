import datasetSource from '@core/dataset/parseDataset.ts?annotated';
import mileageSource from '@core/dataset/parseMileage.ts?annotated';
import estimateSource from '@core/model/estimatePrice.ts?annotated';
import typesSource from '@core/types/CoreTypes.ts?annotated';
import { Trans } from 'react-i18next';
import { CodeFunctionContainer } from '@/features/docs/components/orchestrators/CodeFunctionContainer.tsx';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import type { CodeCard, DocStep } from '@/features/docs/DocsTypes.ts';
import { figures } from '@/features/docs/lib/figures.ts';
import { theoryHref } from '@/features/docs/lib/theoryHref.ts';

const FIGURES = figures();

const [FIRST_SAMPLE] = FIGURES.firstSamples;

const COMPONENTS = { code: <code />, strong: <strong /> };

const MODEL_COMPONENTS = {
	...COMPONENTS,
	theory: <a className="documentation-link" href={theoryHref(THEORY, 'regression-model')} />,
};

const DATASET_CARD: CodeCard = {
	file: 'dataset/parseDataset.ts',
	lines: datasetSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.fieldHead" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.fieldGuard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.fieldReturn" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.headerGuard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.loop" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.fields" ns="docs" components={COMPONENTS} />
			</p>
			<p>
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
			</p>
			<p>
				<Trans i18nKey="code.parseDataset.blocks.end" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const MILEAGE_CARD: CodeCard = {
	file: 'dataset/parseMileage.ts',
	lines: mileageSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.parseMileage.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseMileage.blocks.guard" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.parseMileage.blocks.end" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const TYPES_CARD: CodeCard = {
	file: 'types/CoreTypes.ts',
	lines: typesSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.types.blocks.sample" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.types.blocks.datasetSample" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.types.blocks.thetas" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.types.blocks.trainOptions" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.types.blocks.trainStep" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.types.blocks.scale" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.types.blocks.metrics" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.types.blocks.costPoint" ns="docs" components={COMPONENTS} />
			</p>
		</>
	),
};

const ESTIMATE_CARD: CodeCard = {
	file: 'model/estimatePrice.ts',
	lines: estimateSource,
	explanation: (
		<>
			<p>
				<Trans i18nKey="code.estimatePrice.blocks.imports" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans i18nKey="code.estimatePrice.blocks.head" ns="docs" components={COMPONENTS} />
			</p>
			<p>
				<Trans
					i18nKey="code.estimatePrice.blocks.body"
					ns="docs"
					values={{ mileage: FIGURES.exampleMileage, price: FIGURES.examplePrice }}
					components={MODEL_COMPONENTS}
				/>
			</p>
		</>
	),
};

export const READ_MODEL: DocStep[] = [
	{
		id: 'code-parse-dataset',
		sectionId: 'codeRead',
		label: 'core/dataset/parseDataset.ts',
		title: <Trans i18nKey="code.parseDataset.title" ns="docs" />,
		card: DATASET_CARD,
		aside: <CodeFunctionContainer card={DATASET_CARD} />,
		children: null,
	},
	{
		id: 'code-parse-mileage',
		sectionId: 'codeRead',
		label: 'core/dataset/parseMileage.ts',
		title: <Trans i18nKey="code.parseMileage.title" ns="docs" />,
		card: MILEAGE_CARD,
		aside: <CodeFunctionContainer card={MILEAGE_CARD} />,
		children: null,
	},
	{
		id: 'code-types',
		sectionId: 'codeRead',
		label: 'core/types/CoreTypes.ts',
		title: <Trans i18nKey="code.types.title" ns="docs" />,
		card: TYPES_CARD,
		aside: <CodeFunctionContainer card={TYPES_CARD} />,
		children: null,
	},
	{
		id: 'code-estimate',
		sectionId: 'codeModel',
		label: 'core/model/estimatePrice.ts',
		title: <Trans i18nKey="code.estimatePrice.title" ns="docs" />,
		card: ESTIMATE_CARD,
		aside: <CodeFunctionContainer card={ESTIMATE_CARD} />,
		children: null,
	},
];
