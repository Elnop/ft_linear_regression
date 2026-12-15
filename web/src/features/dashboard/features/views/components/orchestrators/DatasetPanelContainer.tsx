import { DatasetPanel } from '@/features/dashboard/features/views/components/presenters/DatasetPanel.tsx';
import { OverlayPanel } from '@/features/dashboard/features/views/components/presenters/OverlayPanel.tsx';
import { useDatasetRows } from '@/features/dashboard/features/views/hooks/useDatasetRows.ts';
import { overlayRectangle } from '@/features/dashboard/features/views/lib/overlayRectangle.ts';
import { useViewShown } from '@/features/dashboard/shared/features/dashboard-state/hooks/useViewShown.ts';
import { useScene } from '@/shared/features/scene/useScene.ts';

export function DatasetPanelContainer() {
  const { width, chart } = useScene();
  const visible = useViewShown('dataset');
  const rows = useDatasetRows();

  return (
    <OverlayPanel visible={visible} rectangle={overlayRectangle(chart, width)}>
      <DatasetPanel rows={rows} />
    </OverlayPanel>
  );
}
