import type { KeyboardEvent, RefObject } from 'react';
import type { TabId } from '@/features/docs/DocsTypes.ts';

type DocumentationTabProps = {
	item: { id: TabId; index: number; label: string; selected: boolean };
	tabRefs: RefObject<(HTMLButtonElement | null)[]>;
	onSelect: (tab: TabId) => void;
	onKeyDown: (event: KeyboardEvent, i: number) => void;
};

export function DocumentationTab({ item, tabRefs, onSelect, onKeyDown }: DocumentationTabProps) {
	return (
		<button
			ref={(element) => {
				tabRefs.current[item.index] = element;
			}}
			type="button"
			role="tab"
			id={`documentation-tab-${item.id}`}
			className="documentation-tab"
			aria-selected={item.selected}
			aria-controls={item.selected ? `documentation-panel-${item.id}` : undefined}
			tabIndex={item.selected ? 0 : -1}
			onClick={() => onSelect(item.id)}
			onKeyDown={(event) => onKeyDown(event, item.index)}
		>
			{item.label}
		</button>
	);
}
