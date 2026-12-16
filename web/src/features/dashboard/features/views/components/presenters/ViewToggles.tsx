import { useTranslation } from 'react-i18next';
import { ViewToggleButton } from '@/features/dashboard/features/views/components/presenters/ViewToggleButton.tsx';
import type { View } from '@/features/dashboard/shared/features/dashboard-state/DashboardTypes.ts';
import '@/features/dashboard/features/views/styles/view-toggles.css';
import '@/features/dashboard/shared/features/panels/panels.css';

type ViewTogglesProps = {
	view: View;
	onToggle: (view: View) => void;
};

const CHART_ICON = 'M4 4v16h16M8 15l4-4 3 3 5-6';
const DATASET_ICON = 'M4 5h16M4 12h16M4 19h16M10 5v14';

export function ViewToggles({ view, onToggle }: ViewTogglesProps) {
	const { t } = useTranslation('dashboard');
	return (
		<>
			<ViewToggleButton
				view="chart"
				label={t('views.chart')}
				title={t('views.chartTitle')}
				icon={CHART_ICON}
				pressed={view === 'chart'}
				onToggle={onToggle}
			/>
			<ViewToggleButton
				view="dataset"
				label={t('views.dataset')}
				title={t('views.datasetTitle')}
				icon={DATASET_ICON}
				pressed={view === 'dataset'}
				onToggle={onToggle}
			/>
		</>
	);
}
