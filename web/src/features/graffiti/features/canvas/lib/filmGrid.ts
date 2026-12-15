import { FILM_SCALE } from '@/features/graffiti/features/canvas/configs/LayerConfig.ts';
import type { FilmGrid } from '@/features/graffiti/features/canvas/types/FootprintTypes.ts';
import type { Rectangle } from '@/shared/features/scene/types/GeometryTypes.ts';

const CELL = 1 / FILM_SCALE;

export function filmGrid(bounds: Rectangle): FilmGrid {
  const x = Math.floor(bounds.x / CELL) * CELL;
  const y = Math.floor(bounds.y / CELL) * CELL;
  const filmWidth = Math.max(2, Math.ceil((bounds.x + bounds.width - x) / CELL));
  const filmHeight = Math.max(2, Math.ceil((bounds.y + bounds.height - y) / CELL));
  return {
    filmWidth,
    filmHeight,
    bounds: { x, y, width: filmWidth * CELL, height: filmHeight * CELL },
  };
}
