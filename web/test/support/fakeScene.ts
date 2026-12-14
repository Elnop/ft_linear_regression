import { fixedChart } from '@test-support/fixedChart.ts';
import type { Scene } from '@/shared/features/scene/types/SceneTypes.ts';

export function fakeScene(width: number, height: number, rem: number): Scene {
  return {
    width,
    height,
    rem,
    wide: true,
    padding: rem,
    chart: fixedChart,
    title: { rectangle: { x: 0, y: 0, width, height: 4 * rem }, em: rem, lines: [] },
    dashboardTop: 0,
  };
}
