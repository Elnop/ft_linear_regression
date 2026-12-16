import { useTranslation } from 'react-i18next';
import { CLI } from '@/features/docs/ProjectCardsContent.ts';
import '@/features/docs/styles/cards.css';
import '@/features/docs/styles/code.css';

export function CliCard() {
	const { t } = useTranslation('docs');

	return (
		<article className="documentation-card">
			<h3>{t('cli.title')}</h3>
			<p>{t('cli.intro')}</p>
			<pre className="documentation-code documentation-shell" tabIndex={0}>
				{CLI}
			</pre>
		</article>
	);
}
