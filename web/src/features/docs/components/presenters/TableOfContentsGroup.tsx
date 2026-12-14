import { TableOfContentsLink } from '@/features/docs/components/presenters/TableOfContentsLink.tsx';
import type { TableOfContentsSection } from '@/features/docs/DocsTypes.ts';

type TableOfContentsGroupProps = {
  section: TableOfContentsSection;
  prefix: string;
};

export function TableOfContentsGroup({ section, prefix }: TableOfContentsGroupProps) {
  return (
    <div>
      <p className="table-of-contents-title">{section.title}</p>
      <ol>
        {section.items.map(({ step, index }) => (
          <TableOfContentsLink key={step.title} title={step.title} index={index} prefix={prefix} />
        ))}
      </ol>
    </div>
  );
}
