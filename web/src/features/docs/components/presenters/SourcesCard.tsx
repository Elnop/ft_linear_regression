import { useTranslation } from 'react-i18next';
import { SourceLink } from '@/features/docs/components/presenters/SourceLink.tsx';
import { VIDEOS } from '@/features/docs/SourcesContent.ts';
import '@/features/docs/styles/cards.css';

export function SourcesCard() {
	const { t } = useTranslation('docs');

	return (
		<article className="documentation-card">
			<h3>{t('sources.title')}</h3>
			<p>{t('sources.intro')}</p>
			<ul className="documentation-sources">
				<SourceLink {...VIDEOS.machineLearning1} title={t('sources.video.machineLearning1')} />
				<SourceLink {...VIDEOS.machineLearning3} title={t('sources.video.machineLearning3')} />
				<SourceLink {...VIDEOS.machineLearning4} title={t('sources.video.machineLearning4')} />
			</ul>
			<p>{t('sources.own')}</p>
		</article>
	);
}
