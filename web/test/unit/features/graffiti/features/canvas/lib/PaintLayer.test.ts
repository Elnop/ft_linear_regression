import { expect, test } from 'vitest';
import { PaintLayer } from '@/features/graffiti/features/canvas/lib/PaintLayer.ts';
import { stepFlow } from '@/features/graffiti/shared/features/paint-engine/lib/stepFlow.ts';
import { DRY_GLOSS } from '@/features/graffiti/shared/features/paint-engine/FlowConfig.ts';

test('a dried layer keeps its paint where it is and no longer flows', () => {
  const layer = new PaintLayer(
    { color: '#ff2bd6', bounds: { x: 0, y: 0, width: 80, height: 240 } },
    { at: () => 0.5 },
  );
  layer.depositSplat(40, 40, 14, 6000);
  expect(layer.wet).toBe(true);

  layer.dry();
  expect(layer.wet).toBe(false);
  expect(layer.gloss).toBe(DRY_GLOSS);
  expect(layer.wetMass.every((mass) => mass === 0)).toBe(true);

  const film = Float32Array.from(layer.film);
  stepFlow(layer, 1 / 120);
  expect(layer.film).toStrictEqual(film);
  expect(film.some((thickness) => thickness > 0)).toBe(true);
});

function totals(layer: PaintLayer) {
  let mass = 0;
  let weightedY = 0;
  for (let i = 0; i < layer.film.length; i++) {
    mass += layer.film[i];
    weightedY += layer.film[i] * Math.floor(i / layer.filmWidth);
  }
  return { mass, centerY: weightedY / mass };
}

test('a heavy blob drips down without creating or losing paint', () => {
  const layer = new PaintLayer(
    { color: '#ff2bd6', bounds: { x: 0, y: 0, width: 80, height: 240 } },
    { at: () => 0.5 },
  );
  layer.depositSplat(40, 40, 14, 6000);
  const before = totals(layer);
  for (let step = 0; step < 240; step++) stepFlow(layer, 1 / 120);
  const after = totals(layer);
  expect(
    Math.abs(after.mass - before.mass) / before.mass < 1e-4,
    `${before.mass} → ${after.mass}`,
  ).toBe(true);
  expect(after.centerY > before.centerY, `${before.centerY} → ${after.centerY}`).toBe(true);
});
