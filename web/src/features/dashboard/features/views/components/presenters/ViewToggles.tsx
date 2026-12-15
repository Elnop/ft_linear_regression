import { ViewToggleButton } from '@/features/dashboard/features/views/components/presenters/ViewToggleButton.tsx';
import type { View } from '@/features/dashboard/shared/features/dashboard-state/DashboardTypes.ts';
import '@/features/dashboard/features/views/styles/view-toggles.css';
import '@/features/dashboard/shared/features/panels/panels.css';

type ViewTogglesProps = {
  view: View;
  onToggle: (view: View) => void;
};

const TOGGLES = [
  {
    view: 'chart',
    label: 'GRAPHE',
    title: 'Afficher le graphe en version lisible',
    icon: 'M4 4v16h16M8 15l4-4 3 3 5-6',
  },
  {
    view: 'dataset',
    label: 'DATA',
    title: 'Afficher le dataset',
    icon: 'M4 5h16M4 12h16M4 19h16M10 5v14',
  },
] as const;

export function ViewToggles({ view, onToggle }: ViewTogglesProps) {
  return TOGGLES.map((toggle) => (
    <ViewToggleButton
      key={toggle.view}
      {...toggle}
      pressed={view === toggle.view}
      onToggle={onToggle}
    />
  ));
}
