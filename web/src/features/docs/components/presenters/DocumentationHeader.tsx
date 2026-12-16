import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import '@/features/docs/styles/page.css';

type DocumentationHeaderProps = {
	sampleCount: number;
	languageSwitch: ReactNode;
};

export function DocumentationHeader({ sampleCount, languageSwitch }: DocumentationHeaderProps) {
	const { t } = useTranslation('docs');

	return (
		<header className="documentation-header">
			<div className="documentation-header-top">
				<p className="label">{t('header.label')}</p>
				{languageSwitch}
			</div>
			<h2 id="documentation-title" className="documentation-title">
				{t('header.title')}
			</h2>
			<p className="documentation-lead">{t('header.lead', { count: sampleCount })}</p>
		</header>
	);
}
