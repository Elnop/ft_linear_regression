import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';
import type { ChartDomain, ChartMapping } from '@/shared/features/scene/types/ChartTypes.ts';

const DEFAULT_DOMAIN: ChartDomain = { kmMin: 0, kmMax: 250_000, priceMin: 3_000, priceMax: 9_000 };

function chartArea(width: number, height: number, rem: number): Rectangle {
  const left = Math.max(2.5 * rem, width * 0.1);
  const right = Math.max(2 * rem, width * 0.08);
  const top = Math.max(5.625 * rem, height * 0.26);
  const bottom = Math.max(5 * rem, height * 0.17);
  return {
    x: left,
    y: top,
    width: Math.max(1, width - left - right),
    height: Math.max(1, height - top - bottom),
  };
}

export function chartMapping(
  width: number,
  height: number,
  rem: number,
  domain: ChartDomain = DEFAULT_DOMAIN,
): ChartMapping {
  const area = chartArea(width, height, rem);
  const { kmMin, kmMax, priceMin, priceMax } = domain;
  function x(km: number) {
    return area.x + ((km - kmMin) / (kmMax - kmMin)) * area.width;
  }
  function y(price: number) {
    return area.y + (1 - (price - priceMin) / (priceMax - priceMin)) * area.height;
  }
  return { area, domain, x, y, point: (km, price) => ({ x: x(km), y: y(price) }) };
}
