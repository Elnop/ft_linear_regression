import type { ReactNode } from 'react';
import { DocumentationHeader } from '@/features/docs/components/presenters/DocumentationHeader.tsx';
import { DocumentationTabs } from '@/features/docs/components/presenters/DocumentationTabs.tsx';
import { ProjectCards } from '@/features/docs/components/presenters/ProjectCards.tsx';
import { SourcesCard } from '@/features/docs/components/presenters/SourcesCard.tsx';
import { DocumentationPanel } from '@/features/docs/components/presenters/DocumentationPanel.tsx';
import { CODE } from '@/features/docs/CodeContent.tsx';
import { THEORY } from '@/features/docs/TheoryContent.ts';
import { useDocumentationTabs } from '@/features/docs/hooks/useDocumentationTabs.ts';
import { figures } from '@/features/docs/lib/figures.ts';
import { groupSections } from '@/features/docs/lib/sections.ts';
import { DOCUMENTATION_ID } from '@/shared/features/documentation/DocumentationConfig.ts';
import '@/features/docs/styles/page.css';

const FIGURES = figures();

const PANELS = {
	theory: { steps: THEORY, sections: groupSections(THEORY), footer: <SourcesCard /> },
	code: { steps: CODE, sections: groupSections(CODE), footer: <ProjectCards /> },
};

type DocumentationPageProps = {
	languageSwitch: ReactNode;
};

export function DocumentationPage({ languageSwitch }: DocumentationPageProps) {
	const { tab, selectTab, tabRefs, onTabKeyDown } = useDocumentationTabs();

	return (
		<section
			id={DOCUMENTATION_ID}
			className="documentation glass"
			aria-labelledby="documentation-title"
			tabIndex={-1}
		>
			<span className="tape documentation-tape-left" />
			<span className="tape documentation-tape-right" />
			<DocumentationHeader sampleCount={FIGURES.sampleCount} languageSwitch={languageSwitch} />
			<DocumentationTabs
				tab={tab}
				tabRefs={tabRefs}
				onSelect={selectTab}
				onKeyDown={onTabKeyDown}
			/>
			<DocumentationPanel tab={tab} {...PANELS[tab]} />
		</section>
	);
}
