import type { KeyboardEvent, RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { DocumentationTab } from '@/features/docs/components/presenters/DocumentationTab.tsx';
import { TABS } from '@/features/docs/configs/TabsConfig.ts';
import '@/features/docs/styles/tabs.css';
import type { TabId } from '@/features/docs/DocsTypes.ts';

type DocumentationTabsProps = {
	tab: TabId;
	tabRefs: RefObject<(HTMLButtonElement | null)[]>;
	onSelect: (tab: TabId) => void;
	onKeyDown: (event: KeyboardEvent, i: number) => void;
};

export function DocumentationTabs({ tab, tabRefs, onSelect, onKeyDown }: DocumentationTabsProps) {
	const { t } = useTranslation('docs');

	return (
		<div className="documentation-tabs" role="tablist" aria-label={t('tabs.label')}>
			{TABS.map((id, index) => (
				<DocumentationTab
					key={id}
					item={{ id, index, label: t(`tabs.${id}`), selected: tab === id }}
					tabRefs={tabRefs}
					onSelect={onSelect}
					onKeyDown={onKeyDown}
				/>
			))}
		</div>
	);
}
