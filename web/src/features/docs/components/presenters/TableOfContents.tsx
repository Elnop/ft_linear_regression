import { TableOfContentsGroup } from '@/features/docs/components/presenters/TableOfContentsGroup.tsx';
import '@/features/docs/styles/table-of-contents.css';
import type { TableOfContentsSection } from '@/features/docs/DocsTypes.ts';

type TableOfContentsProps = {
  sections: TableOfContentsSection[];
  prefix: string;
};

export function TableOfContents({ sections, prefix }: TableOfContentsProps) {
  return (
    <nav className="table-of-contents" aria-label="Sommaire">
      <p className="label">Sommaire</p>
      <div className="table-of-contents-sections">
        {sections.map((section) => (
          <TableOfContentsGroup key={section.title} section={section} prefix={prefix} />
        ))}
      </div>
    </nav>
  );
}
