import { useTranslation } from 'react-i18next';
import { plainPrediction } from '@/features/dashboard/features/views/lib/plainPrediction.ts';
import { usePrediction } from '@/features/dashboard/shared/features/dashboard-state/hooks/usePrediction.ts';
import { selectUsableThetas } from '@/features/dashboard/shared/features/dashboard-state/lib/selectUsableThetas.ts';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';
import { lineSegment } from '@/shared/features/scene/lib/lineSegment.ts';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

export function usePlainChartData(chart: ChartMapping) {
	const { i18n } = useTranslation('dashboard');
	const visiblePoints = useAnimationPlayback((state) => state.visiblePoints);
	const samples = useRegression((state) => state.samples);
	const thetas = useRegression(selectUsableThetas);
	const prediction = usePrediction();
	return {
		samples: samples.slice(0, visiblePoints),
		line: thetas ? lineSegment(thetas, chart, chart.area) : null,
		prediction: plainPrediction(prediction, i18n.language),
	};
}
