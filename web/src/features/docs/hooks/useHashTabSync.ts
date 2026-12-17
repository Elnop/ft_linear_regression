import { useEffect, useRef } from 'react';
import { tabFromHash } from '@/features/docs/lib/tabFromHash.ts';
import { TABS } from '@/features/docs/configs/TabsConfig.ts';
import type { TabId } from '@/features/docs/DocsTypes.ts';
import { DOCUMENTATION_ID } from '@/shared/features/documentation/DocumentationConfig.ts';
import { scrollToElement } from '@/shared/features/scroll/lib/scrollToElement.ts';

export function useHashTabSync(tab: TabId, setTab: (tab: TabId) => void) {
	const isFirstRun = useRef(true);

	useEffect(() => {
		function openTabOfHash() {
			const next = tabFromHash(location.hash, TABS);
			if (next) setTab(next);
		}
		window.addEventListener('hashchange', openTabOfHash);
		return () => {
			window.removeEventListener('hashchange', openTabOfHash);
		};
	}, [setTab]);

	useEffect(() => {
		const target = location.hash.slice(1);
		const isStepOfTab = target.startsWith(`${DOCUMENTATION_ID}-${tab}-`);
		const isBareOnMount = target === DOCUMENTATION_ID && isFirstRun.current;
		if (isStepOfTab || isBareOnMount) scrollToElement(target);
		isFirstRun.current = false;
	}, [tab]);
}
