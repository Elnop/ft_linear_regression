import type { CSSProperties, ReactNode } from 'react';
import { DashboardAsideLayout } from '@/features/dashboard/components/orchestrators/DashboardAsideLayout.tsx';
import { DashboardFooterLayout } from '@/features/dashboard/components/orchestrators/DashboardFooterLayout.tsx';
import { DashboardHeadLayout } from '@/features/dashboard/components/orchestrators/DashboardHeadLayout.tsx';
import { SkipButtonContainer } from '@/features/dashboard/features/training/components/orchestrators/SkipButtonContainer.tsx';
import { useScene } from '@/shared/features/scene/useScene.ts';
import { ASIDE_WIDTH_REM, HEAD_WIDTH_REM } from '@/shared/features/scene/configs/SceneConfig.ts';

type DashboardMainLayoutProps = { languageSwitch: ReactNode };

export function DashboardMainLayout({ languageSwitch }: DashboardMainLayoutProps) {
	const { padding, dashboardTop } = useScene();
	const geometry: CSSProperties & Record<`--${string}`, string> = {
		'--dashboard-top': `${dashboardTop}px`,
		'--dashboard-padding': `${padding}px`,
		'--aside-width': `${ASIDE_WIDTH_REM}rem`,
		'--head-width': `${HEAD_WIDTH_REM}rem`,
	};
	return (
		<main className="dashboard-root" style={geometry}>
			<h1 className="sr-only">ft_linear_regression</h1>
			<DashboardHeadLayout languageSwitch={languageSwitch} />
			<DashboardAsideLayout />
			<DashboardFooterLayout />
			<SkipButtonContainer />
		</main>
	);
}
