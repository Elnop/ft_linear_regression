import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';

export function useProgress(): { label: string; value: string } {
	const { t } = useTranslation('dashboard');
	const iteration = useRegression((state) => state.iteration);
	const total = useRegression((state) => state.samples.length);
	return useAnimationPlayback(
		useShallow((state) =>
			state.phase === 'descent' || state.phase === 'interactive'
				? { label: t('readout.progress.iteration'), value: formatNumber(iteration) }
				: { label: t('readout.progress.points'), value: `${state.visiblePoints} / ${total}` },
		),
	);
}
