import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';
import type { TitleLayout } from '@/shared/features/scene/types/TitleTypes.ts';

export type Scene = {
  width: number;
  height: number;
  rem: number;
  wide: boolean;
  padding: number;
  chart: ChartMapping;
  title: TitleLayout;
  dashboardTop: number;
};
