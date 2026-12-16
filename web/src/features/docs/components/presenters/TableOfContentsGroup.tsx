import { useTranslation } from 'react-i18next';
import { TableOfContentsLink } from '@/features/docs/components/presenters/TableOfContentsLink.tsx';
import type { TableOfContentsSection } from '@/features/docs/DocsTypes.ts';

type TableOfContentsGroupProps = {
	section: TableOfContentsSection;
	prefix: string;
};

export function TableOfContentsGroup({ section, prefix }: TableOfContentsGroupProps) {
	const { t } = useTranslation('docs');

	return (
		<div>
			<p className="table-of-contents-title">{t(`sections.${section.id}`)}</p>
			<ol>
				{section.items.map(({ step, index }) => (
					<TableOfContentsLink key={step.id} title={step.title} index={index} prefix={prefix} />
				))}
			</ol>
		</div>
	);
}
