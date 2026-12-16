import { useTranslation } from 'react-i18next';
import '@/features/docs/styles/page.css';

type DocumentationHeaderProps = {
	sampleCount: number;
};

export function DocumentationHeader({ sampleCount }: DocumentationHeaderProps) {
	const { t } = useTranslation('docs');

	return (
		<header className="documentation-header">
			<p className="label">{t('header.label')}</p>
			<h2 id="documentation-title" className="documentation-title">
				{t('header.title')}
			</h2>
			<p className="documentation-lead">{t('header.lead', { count: sampleCount })}</p>
		</header>
	);
}
