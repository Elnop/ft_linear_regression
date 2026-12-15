import { expect, test } from 'vitest';
import { chartMapping } from '@/shared/features/scene/lib/chartMapping.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

function sample(width: number, height: number, rem: number) {
  const chart = chartMapping(width, height, rem);
  return {
    area: chart.area,
    points: [0, 40_000, 125_000, 250_000].map((km) => chart.point(km, 3_000 + km / 50)),
  };
}

test('the chart area leaves margins that scale with the viewport and the root size', () => {
  const samples = [sample(1440, 900, 16), sample(320, 480, 16), sample(1000, 700, 22)];
  expect(fingerprint(samples)).toBe('fa106295-98961c0b');
});

test('a custom domain maps its own corners to the area corners', () => {
  const domain = { kmMin: 10, kmMax: 110, priceMin: 1, priceMax: 5 };
  const chart = chartMapping(800, 600, 16, domain);
  expect(chart.domain).toBe(domain);
  expect(chart.point(10, 5)).toStrictEqual({ x: chart.area.x, y: chart.area.y });
  expect(chart.x(110)).toBe(chart.area.x + chart.area.width);
  expect(chart.y(1)).toBe(chart.area.y + chart.area.height);
});
