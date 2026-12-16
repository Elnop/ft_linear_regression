import { useTranslation } from 'react-i18next';
import { useProgress } from '@/features/dashboard/features/regression-readout/hooks/useProgress.ts';
import { HeaderChips } from '@/features/dashboard/features/regression-readout/components/presenters/HeaderChips.tsx';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';
import { formatNumber } from '@/features/dashboard/shared/features/formatting/formatNumber.ts';

export function HeaderChipsContainer() {
	const { i18n } = useTranslation('dashboard');
	const theta0 = useRegression((state) => state.thetas?.theta0 ?? null);
	const theta1 = useRegression((state) => state.thetas?.theta1 ?? null);
	const progress = useProgress();
	return (
		<HeaderChips
			theta0={formatNumber(theta0, i18n.language, 2)}
			theta1={formatNumber(theta1, i18n.language, 6)}
			progress={progress}
		/>
	);
}
