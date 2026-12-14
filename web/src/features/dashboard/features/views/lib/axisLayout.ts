import { chartTicks, formatTick } from '@/features/dashboard/features/views/lib/ticks.ts';
import type {
  AxisLayout,
  Label,
  Segment,
} from '@/features/dashboard/features/views/types/AxisLayoutTypes.ts';
import type { ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

const BASELINE_SHIFT = 0.36;

function priceGridLines(chart: ChartMapping, priceTicks: number[], right: number): Segment[] {
  return priceTicks.map((price) => ({
    key: price,
    x1: chart.area.x,
    x2: right,
    y1: chart.y(price),
    y2: chart.y(price),
  }));
}

function kmGridLines(chart: ChartMapping, kmTicks: number[], bottom: number): Segment[] {
  return kmTicks.map((km) => ({
    key: km,
    x1: chart.x(km),
    x2: chart.x(km),
    y1: chart.area.y,
    y2: bottom,
  }));
}

function kmTickLabels(chart: ChartMapping, kmTicks: number[], y: number): Label[] {
  return kmTicks.map((km) => ({ key: km, text: formatTick(km), x: chart.x(km), y }));
}

function priceTickLabels(
  chart: ChartMapping,
  priceTicks: number[],
  offsets: { labelGap: number; fontSize: number },
): Label[] {
  return priceTicks.map((price) => ({
    key: price,
    text: formatTick(price),
    x: chart.area.x - offsets.labelGap,
    y: chart.y(price) + offsets.fontSize * BASELINE_SHIFT,
  }));
}

export function axisLayout(chart: ChartMapping, fontSize: number, labelGap: number): AxisLayout {
  const { area } = chart;
  const { kmTicks, priceTicks } = chartTicks(chart.domain);
  const bottom = area.y + area.height;
  const right = area.x + area.width;
  return {
    bottom,
    right,
    priceGrid: priceGridLines(chart, priceTicks, right),
    kmGrid: kmGridLines(chart, kmTicks, bottom),
    kmLabels: kmTickLabels(chart, kmTicks, bottom + labelGap + fontSize),
    priceLabels: priceTickLabels(chart, priceTicks, { labelGap, fontSize }),
  };
}
