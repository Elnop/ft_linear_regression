import { useTranslation } from 'react-i18next';
import { WallMarker } from '@/features/dashboard/features/prediction/components/presenters/WallMarker.tsx';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import { useViewShown } from '@/features/dashboard/shared/features/dashboard-state/hooks/useViewShown.ts';
import { usePrediction } from '@/features/dashboard/shared/features/dashboard-state/hooks/usePrediction.ts';
import { useScene } from '@/shared/features/scene/useScene.ts';

export function WallMarkerContainer() {
	const { i18n } = useTranslation('dashboard');
	const scene = useScene();
	const { price, at } = usePrediction();
	const visible = useViewShown('wall');
	return (
		<WallMarker
			at={visible ? at : null}
			price={price === null ? null : formatNumber(price, i18n.language)}
			axisY={scene.chart.area.y + scene.chart.area.height}
			width={scene.width}
			height={scene.height}
			rem={scene.rem}
		/>
	);
}
