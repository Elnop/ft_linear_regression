import type { ReactNode } from 'react';
import { DashboardMainLayout } from '@/features/dashboard/components/orchestrators/DashboardMainLayout.tsx';
import { WallAxesContainer } from '@/features/dashboard/features/views/components/orchestrators/WallAxesContainer.tsx';
import { DatasetPanelContainer } from '@/features/dashboard/features/views/components/orchestrators/DatasetPanelContainer.tsx';
import { PlainChartContainer } from '@/features/dashboard/features/views/components/orchestrators/PlainChartContainer.tsx';
import { WallMarkerContainer } from '@/features/dashboard/features/prediction/components/orchestrators/WallMarkerContainer.tsx';
import { selectInterfaceVisible } from '@/features/dashboard/shared/features/dashboard-state/lib/animationPlaybackSelectors.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';
import { useScene } from '@/shared/features/scene/useScene.ts';
import '@/features/dashboard/dashboard.css';

type DashboardLayoutProps = { documentation: ReactNode; languageSwitch: ReactNode };

export function DashboardLayout({ documentation, languageSwitch }: DashboardLayoutProps) {
	const { padding } = useScene();
	const visible = useAnimationPlayback(selectInterfaceVisible);

	return (
		<>
			<WallAxesContainer />
			<WallMarkerContainer />
			<PlainChartContainer />
			<DatasetPanelContainer />
			<DashboardMainLayout languageSwitch={languageSwitch} />
			{visible && (
				<div className="documentation-page" style={{ padding: `0 ${padding}px ${padding}px` }}>
					{documentation}
				</div>
			)}
		</>
	);
}
