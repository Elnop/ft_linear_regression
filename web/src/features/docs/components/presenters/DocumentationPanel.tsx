import type { ReactNode } from 'react';
import { StepsPanel } from '@/features/docs/components/presenters/StepsPanel.tsx';
import type { DocStep, TabId, TableOfContentsSection } from '@/features/docs/DocsTypes.ts';

type DocumentationPanelProps = {
  tab: TabId;
  steps: DocStep[];
  sections: TableOfContentsSection[];
  footer: ReactNode;
};

export function DocumentationPanel({ tab, steps, sections, footer }: DocumentationPanelProps) {
  return (
    <div
      role="tabpanel"
      id={`documentation-panel-${tab}`}
      aria-labelledby={`documentation-tab-${tab}`}
      className="documentation-panel"
    >
      <StepsPanel steps={steps} sections={sections} footer={footer} prefix={tab} />
    </div>
  );
}
