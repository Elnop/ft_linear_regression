import { Trans, useTranslation } from 'react-i18next';
import { REPOSITORY } from '@/features/docs/SourcesContent.ts';
import '@/features/docs/styles/cards.css';
import '@/features/docs/styles/code.css';

export function ProjectStructureCard() {
	const { t } = useTranslation('docs');

	return (
		<article className="documentation-card">
			<h3>{t('project.title')}</h3>
			<pre className="documentation-code documentation-shell" tabIndex={0}>
				{t('project.tree')}
			</pre>
			<p>
				<Trans i18nKey="project.coreNoNode" ns="docs" components={{ code: <code /> }} />
			</p>
			<p>{t('project.noImage')}</p>
			<p>
				<a className="documentation-link" href={REPOSITORY} target="_blank" rel="noreferrer">
					{t('project.github')}
				</a>
			</p>
		</article>
	);
}
