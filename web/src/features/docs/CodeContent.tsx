import csvSource from '@core/parseDataset.ts?annotated';
import gradientSource from '@core/gradientStep.ts?annotated';
import hypothesisSource from '@core/estimatePrice.ts?annotated';
import metricsSource from '@core/metrics.ts?annotated';
import normalizeSource from '@core/normalize.ts?annotated';
import trainSource from '@core/trainSteps.ts?annotated';
import { Trans } from 'react-i18next';
import { CLI } from '@/features/docs/CliContent.ts';
import { REPOSITORY } from '@/features/docs/SourcesContent.ts';
import { CodeContainer } from '@/features/docs/components/orchestrators/CodeContainer.tsx';
import { pick, pickAll } from '@/features/docs/lib/pick.ts';
import type { DocStep } from '@/features/docs/DocsTypes.ts';
import { figures } from '@/features/docs/lib/figures.ts';

const FIGURES = figures();

export const CODE: DocStep[] = [
	{
		id: 'code-project',
		sectionId: 'codeProject',
		label: 'core/ cli/ web/',
		title: <Trans i18nKey="code.project.title" ns="docs" />,
		aside: (
			<pre className="documentation-code documentation-shell" tabIndex={0}>
				<Trans i18nKey="code.project.tree" ns="docs" />
			</pre>
		),
		children: (
			<>
				<p>
					<Trans i18nKey="code.project.coreNoNode" ns="docs" components={{ code: <code /> }} />
				</p>
				<p>
					<Trans i18nKey="code.project.noImage" ns="docs" />
				</p>
				<p>
					<a className="documentation-link" href={REPOSITORY} target="_blank" rel="noreferrer">
						<Trans i18nKey="code.project.github" ns="docs" />
					</a>
				</p>
			</>
		),
	},
	{
		id: 'code-cli',
		sectionId: 'codeProject',
		label: 'cli/',
		title: <Trans i18nKey="code.cli.title" ns="docs" />,
		aside: (
			<pre className="documentation-code documentation-shell" tabIndex={0}>
				{CLI}
			</pre>
		),
		children: (
			<>
				<p>
					<Trans i18nKey="code.cli.intro" ns="docs" />
				</p>
				<p>
					<Trans i18nKey="code.cli.computed" ns="docs" components={{ code: <code /> }} />
				</p>
			</>
		),
	},
	{
		id: 'code-parse',
		sectionId: 'codeModel',
		label: 'core/parseDataset.ts',
		title: <Trans i18nKey="code.parse.title" ns="docs" />,
		aside: <CodeContainer lines={pick(csvSource, 'parseDataset')} />,
		children: (
			<>
				<p>
					<Trans i18nKey="code.parse.p1" ns="docs" components={{ code: <code /> }} />
				</p>
				<p>
					<Trans i18nKey="code.parse.p2" ns="docs" components={{ code: <code /> }} />
				</p>
			</>
		),
	},
	{
		id: 'code-estimate',
		sectionId: 'codeModel',
		label: 'core/estimatePrice.ts',
		title: <Trans i18nKey="code.estimate.title" ns="docs" />,
		aside: <CodeContainer lines={pick(hypothesisSource, 'estimatePrice')} />,
		children: (
			<>
				<p>
					<Trans i18nKey="code.estimate.p1" ns="docs" components={{ code: <code /> }} />
				</p>
				<p>
					<Trans i18nKey="code.estimate.p2" ns="docs" components={{ code: <code /> }} />
				</p>
			</>
		),
	},
	{
		id: 'code-metrics',
		sectionId: 'codeModel',
		label: 'core/metrics.ts',
		title: <Trans i18nKey="code.metrics.title" ns="docs" />,
		aside: <CodeContainer lines={pickAll(metricsSource, ['sumOfSquaredErrors', 'cost', 'r2'])} />,
		children: (
			<>
				<p>
					<Trans i18nKey="code.metrics.p1" ns="docs" components={{ code: <code /> }} />
				</p>
				<p>
					<Trans i18nKey="code.metrics.p2" ns="docs" values={{ r2: FIGURES.r2 }} />
				</p>
			</>
		),
	},
	{
		id: 'code-step',
		sectionId: 'codeTraining',
		label: 'core/gradientStep.ts',
		title: <Trans i18nKey="code.step.title" ns="docs" />,
		aside: <CodeContainer lines={pick(gradientSource, 'gradientStep')} />,
		children: (
			<>
				<p>
					<Trans
						i18nKey="code.step.p1"
						ns="docs"
						components={{ code: <code />, strong: <strong /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="code.step.p2"
						ns="docs"
						components={{ code: <code />, strong: <strong /> }}
					/>
				</p>
			</>
		),
	},
	{
		id: 'code-normalize',
		sectionId: 'codeTraining',
		label: 'core/normalize.ts',
		title: <Trans i18nKey="code.normalize.title" ns="docs" />,
		aside: (
			<CodeContainer lines={pickAll(normalizeSource, ['normalizeSamples', 'denormalizeThetas'])} />
		),
		children: (
			<>
				<p>
					<Trans i18nKey="code.normalize.p1" ns="docs" />
				</p>
				<p>
					<Trans i18nKey="code.normalize.p2" ns="docs" components={{ code: <code /> }} />
				</p>
			</>
		),
	},
	{
		id: 'code-loop',
		sectionId: 'codeTraining',
		label: 'core/trainSteps.ts',
		title: <Trans i18nKey="code.loop.title" ns="docs" />,
		aside: <CodeContainer lines={pick(trainSource, 'trainSteps')} />,
		children: (
			<>
				<p>
					<Trans
						i18nKey="code.loop.p1"
						ns="docs"
						components={{ code: <code />, strong: <strong /> }}
					/>
				</p>
				<p>
					<Trans
						i18nKey="code.loop.p2"
						ns="docs"
						components={{ code: <code />, strong: <strong /> }}
					/>
				</p>
			</>
		),
	},
];
