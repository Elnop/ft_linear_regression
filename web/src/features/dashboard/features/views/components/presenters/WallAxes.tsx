import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { GridLines } from '@/features/dashboard/features/views/components/presenters/GridLines.tsx';
import { WallAxesChalk } from '@/features/dashboard/features/views/components/presenters/WallAxesChalk.tsx';
import { WallAxesText } from '@/features/dashboard/features/views/components/presenters/WallAxesText.tsx';
import { axisLayout } from '@/features/dashboard/features/views/lib/axisLayout.ts';
import { wallAxesLabelValues } from '@/features/dashboard/features/views/lib/wallAxesLabelValues.ts';
import { textSize } from '@/shared/features/type-scale/lib/typeScale.ts';
import '@/features/dashboard/features/views/styles/wall-axes.css';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

type WallAxesProps = {
	chart: ChartMapping;
	width: number;
	height: number;
	rem: number;
	visible: boolean;
};

export function WallAxes({ chart, width, height, rem, visible }: WallAxesProps) {
	const { t } = useTranslation('dashboard');
	const fontSize = textSize('sm', width, rem);
	const layout = axisLayout(chart, fontSize, 0.75 * rem);
	return (
		<motion.svg
			className="wall-axes"
			width={width}
			height={height}
			viewBox={`0 0 ${width} ${height}`}
			role="img"
			aria-label={t('views.wallAxesLabel', wallAxesLabelValues(chart.domain))}
			initial={false}
			animate={{ opacity: visible ? 1 : 0 }}
			transition={{ duration: 0.8 }}
		>
			<g className="wall-axes-grid" strokeWidth="1" strokeDasharray="2 7">
				<GridLines segments={[...layout.priceGrid.slice(1), ...layout.kmGrid.slice(1)]} />
			</g>
			<WallAxesChalk area={chart.area} layout={layout} />
			<WallAxesText area={chart.area} layout={layout} width={width} rem={rem} fontSize={fontSize} />
		</motion.svg>
	);
}
