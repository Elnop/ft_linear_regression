import { expect, test } from 'vitest';
import { PaintLayer } from '@/features/graffiti/features/canvas/lib/PaintLayer.ts';
import { DRY_GLOSS } from '@/features/graffiti/shared/features/paint-engine/FlowConfig.ts';

function sprayedLayer() {
  const layer = new PaintLayer(
    { color: '#ff2bd6', bounds: { x: 0, y: 0, width: 80, height: 240 } },
    { at: () => 0.5 },
  );
  layer.depositSplat(40, 40, 14, 6000);
  return layer;
}

test('a splat deposits its whole mass and makes the layer wet', () => {
  const layer = sprayedLayer();
  const mass = layer.film.reduce((sum, thickness) => sum + thickness, 0);
  expect(layer.wet).toBe(true);
  expect(mass).toBeGreaterThan(0);
  expect(layer.wetMass).toStrictEqual(layer.film);
});

test('drying a layer keeps its paint, empties the wet mass and glosses it down', () => {
  const layer = sprayedLayer();
  const film = Float32Array.from(layer.film);

  layer.dry();
  expect(layer.wet).toBe(false);
  expect(layer.gloss).toBe(DRY_GLOSS);
  expect(layer.wetMass.every((mass) => mass === 0)).toBe(true);
  expect(layer.film).toStrictEqual(film);
  expect(film.some((thickness) => thickness > 0)).toBe(true);
});
