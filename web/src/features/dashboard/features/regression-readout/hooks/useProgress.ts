import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';
import { useAnimationPlayback } from '@/features/dashboard/shared/features/dashboard-state/hooks/useAnimationPlayback.ts';

export function useProgress(): { label: string; value: string } {
	const { t, i18n } = useTranslation('dashboard');
	const iteration = useRegression((state) => state.iteration);
	const total = useRegression((state) => state.samples.length);
	return useAnimationPlayback(
		useShallow((state) =>
			state.phase === 'descent' || state.phase === 'interactive'
				? { label: t('readout.progress.iteration'), value: formatNumber(iteration, i18n.language) }
				: { label: t('readout.progress.points'), value: `${state.visiblePoints} / ${total}` },
		),
	);
}
