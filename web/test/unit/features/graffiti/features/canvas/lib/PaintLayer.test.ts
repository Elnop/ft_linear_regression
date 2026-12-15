import { expect, test } from 'vitest';
import { PaintLayer } from '@/features/graffiti/features/canvas/lib/PaintLayer.ts';
import { DRY_GLOSS } from '@/features/graffiti/shared/features/paint-engine/FlowConfig.ts';
import { fingerprint } from '@test-support/fingerprint.ts';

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

test('a sprayed layer keeps the same film, mist and dirty areas', () => {
  const layer = new PaintLayer(
    { color: '#12ab90', bounds: { x: 13.3, y: 7.9, width: 91.7, height: 130.2 }, z: 2 },
    { at: (x, y) => 0.3 + 0.4 * Math.sin(x * 0.7 + y * 0.3) ** 2 },
  );
  layer.depositFilm(20.25, 30.5, 900);
  layer.depositFilm(-5, 30.5, 900);
  layer.depositFilm(60.1, 90.7, 400);
  layer.depositSplat(40, 40, 14, 6000);
  layer.depositSplat(100, 130, 9.5, 2500);
  layer.depositSplat(300, 300, 9.5, 2500);
  layer.depositMist(30.4, 50.6, 40, 2.3);
  layer.depositMist(90, 120, 25, 0.2);
  layer.depositMist(-40, 120, 25, 3);
  const arrays = [
    layer.roughness,
    layer.residual,
    layer.pin,
    layer.film,
    layer.wetMass,
    layer.mist,
  ];
  const dirty = [layer.active, layer.filmDirty, layer.mistDirty].map(({ x0, y0, x1, y1 }) => [
    x0,
    y0,
    x1,
    y1,
  ]);
  expect(
    fingerprint({
      id: layer.id,
      bounds: layer.bounds,
      sizes: [layer.filmWidth, layer.filmHeight, layer.mistWidth, layer.mistHeight],
      arrays: arrays.map((array) => Array.from(array)),
      dirty,
      shown: layer.shownColor(),
    }),
  ).toBe('96b50137-7b6fd729');
});
