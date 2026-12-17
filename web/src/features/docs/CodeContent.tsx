import { Trans } from 'react-i18next';
import { CLI } from '@/features/docs/CliContent.ts';
import { READ_MODEL } from '@/features/docs/ReadModelContent.tsx';
import { RESULT } from '@/features/docs/ResultContent.tsx';
import { SCALE_ERROR } from '@/features/docs/ScaleErrorContent.tsx';
import { REPOSITORY } from '@/features/docs/SourcesContent.ts';
import { TRAINING } from '@/features/docs/TrainingContent.tsx';
import type { DocStep } from '@/features/docs/DocsTypes.ts';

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
	...READ_MODEL,
	...SCALE_ERROR,
	...TRAINING,
	...RESULT,
];
