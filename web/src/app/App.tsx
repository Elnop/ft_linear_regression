import { MotionConfig } from 'motion/react';
import { DashboardLayout } from '@/features/dashboard/components/orchestrators/DashboardLayout.tsx';
import { DocumentationPage } from '@/features/docs/components/orchestrators/DocumentationPage.tsx';
import { GraffitiLayout } from '@/features/graffiti/GraffitiLayout.tsx';
import { LanguageSwitchContainer } from '@/features/language-switch/LanguageSwitchContainer.tsx';

export function App() {
	return (
		<MotionConfig reducedMotion="user">
			<GraffitiLayout />
			<DashboardLayout
				documentation={<DocumentationPage languageSwitch={<LanguageSwitchContainer />} />}
				languageSwitch={<LanguageSwitchContainer />}
			/>
		</MotionConfig>
	);
}
