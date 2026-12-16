import { useTranslation } from 'react-i18next';
import { TableOfContentsGroup } from '@/features/docs/components/presenters/TableOfContentsGroup.tsx';
import '@/features/docs/styles/table-of-contents.css';
import type { TableOfContentsSection } from '@/features/docs/DocsTypes.ts';

type TableOfContentsProps = {
	sections: TableOfContentsSection[];
	prefix: string;
};

export function TableOfContents({ sections, prefix }: TableOfContentsProps) {
	const { t } = useTranslation('docs');

	return (
		<nav className="table-of-contents" aria-label={t('toc.label')}>
			<p className="label">{t('toc.title')}</p>
			<div className="table-of-contents-sections">
				{sections.map((section) => (
					<TableOfContentsGroup key={section.id} section={section} prefix={prefix} />
				))}
			</div>
		</nav>
	);
}
