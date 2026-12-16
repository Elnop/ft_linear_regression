import { TickLabels } from '@/features/dashboard/features/views/components/presenters/TickLabels.tsx';
import { WallAxesTitles } from '@/features/dashboard/features/views/components/presenters/WallAxesTitles.tsx';
import { textSize } from '@/shared/features/type-scale/lib/typeScale.ts';
import { COMPACT_BELOW_REM } from '@/features/dashboard/features/views/DashboardLayoutConfig.ts';
import type { AxisLayout } from '@/features/dashboard/features/views/types/AxisLayoutTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

type WallAxesTextProps = {
	area: Rectangle;
	layout: AxisLayout;
	width: number;
	rem: number;
	fontSize: number;
};

export function WallAxesText({ area, layout, width, rem, fontSize }: WallAxesTextProps) {
	const small = width < COMPACT_BELOW_REM * rem;
	return (
		<g className="axis-text" fontSize={fontSize}>
			<TickLabels kmLabels={layout.kmLabels} priceLabels={layout.priceLabels} />
			<WallAxesTitles
				area={area}
				bottom={layout.bottom}
				rem={rem}
				small={small}
				fontSize={textSize('base', width, rem)}
			/>
		</g>
	);
}
