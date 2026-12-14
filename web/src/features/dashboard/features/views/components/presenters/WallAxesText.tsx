import { TickLabels } from '@/features/dashboard/features/views/components/presenters/TickLabels.tsx';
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
  const titleSize = textSize('base', width, rem);
  return (
    <g className="axis-text" fontSize={fontSize}>
      <TickLabels kmLabels={layout.kmLabels} priceLabels={layout.priceLabels} />
      <text
        x={area.x + 0.75 * rem}
        y={layout.bottom - 0.75 * rem}
        textAnchor="start"
        fontSize={titleSize}
      >
        kilométrage (km) →
      </text>
      <text
        x={area.x - 0.75 * rem}
        y={area.y - (small ? 1 : 1.375) * rem}
        textAnchor="start"
        fontSize={titleSize}
      >
        ↑ prix (€)
      </text>
    </g>
  );
}
