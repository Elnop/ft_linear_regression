import { CostPanel } from '@/features/dashboard/features/regression-readout/components/presenters/CostPanel.tsx';
import { useCostText } from '@/features/dashboard/features/regression-readout/hooks/useCostText.ts';
import { useRegression } from '@/features/dashboard/shared/features/dashboard-state/hooks/useRegression.ts';

export function CostPanelContainer() {
	const history = useRegression((state) => state.costHistory);
	const diverged = useRegression((state) => state.diverged);
	const { cost, iterations, iterationsText } = useCostText(history);
	return (
		<CostPanel
			history={history}
			diverged={diverged}
			cost={cost}
			iterations={iterations}
			iterationsText={iterationsText}
		/>
	);
}
