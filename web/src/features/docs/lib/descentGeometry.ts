import type { DescentGeometry, FigurePoint } from '@/features/docs/DocsTypes.ts';

const START_X = 40;
const STEP_XS = [START_X, 105, 148, 176, 191];
const CURVE_POINTS = 41;

function pointAt(x: number): FigurePoint {
  return { x, y: 195 - 0.0052 * (x - 200) ** 2 };
}

function curvePath(): string {
  return Array.from({ length: CURVE_POINTS }, (_, i) => {
    const { x, y } = pointAt(20 + i * 9);
    return `${i ? 'L' : 'M'}${x},${y.toFixed(1)}`;
  }).join(' ');
}

export function descentGeometry(): DescentGeometry {
  const dots = STEP_XS.map(pointAt);
  return {
    path: curvePath(),
    start: pointAt(START_X),
    dots,
    strides: dots.slice(1).map((to, i) => ({ from: dots[i] ?? pointAt(START_X), to })),
  };
}
