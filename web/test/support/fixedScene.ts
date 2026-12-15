import { fixedChart } from '@test-support/fixedChart.ts';
import type { Scene } from '@/shared/features/scene/types/SceneTypes.ts';

export function fixedScene(width: number, wide: boolean): Scene {
  return {
    width,
    height: 900,
    rem: 16,
    wide,
    padding: 44,
    chart: fixedChart,
    title: {
      rectangle: { x: 44, y: 24, width: 600, height: 120 },
      em: 40,
      lines: [{ text: 'ft_linear_regression', x: 44, baseline: 90 }],
    },
    dashboardTop: 24,
  };
}
